tasks.register("dev") {
    group = "application"
    description = "Startet Backend (Port 8080) und Frontend-Dev-Server (Port 5173) parallel."
    dependsOn(":backend:bootRun", ":frontend:dev")
}
