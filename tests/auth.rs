use app::models::User;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_can_register(app: Application) -> laravel::Result<()> {
    app.post("/register")
        .form([
            ("name", "Maria Silva"),
            ("email", "maria@example.com"),
            ("password", "senha-forte"),
            ("password_confirmation", "senha-forte"),
        ])
        .await
        .assert_redirect_to("/dashboard")
        .assert_authenticated();

    app.assert_database_has(
        "users",
        json!({
            "name": "Maria Silva",
            "email": "maria@example.com",
        }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn users_can_log_in(app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { password: "senha-forte" }).await?;

    let response = app
        .post("/login")
        .form([("email", user.email.as_str()), ("password", "senha-forte")])
        .await;

    response.assert_redirect_to("/dashboard").assert_authenticated_as(&user);

    app.get("/dashboard").with_cookies_from(&response).await.assert_ok();

    Ok(())
}

#[laravel::test]
async fn users_can_log_out(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let response = app.post("/logout").acting_as(&user).await;

    response.assert_redirect_to("/").assert_guest();

    Ok(())
}

#[laravel::test]
async fn guests_cannot_visit_the_dashboard(app: Application) {
    app.get("/dashboard").await.assert_redirect_to("/login");
}
