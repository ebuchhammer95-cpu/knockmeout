import com.github.gradle.node.npm.task.NpmTask

plugins {
    base
    id("com.github.node-gradle.node") version "7.1.0"
}

node {
    // Gradle lädt Node selbst herunter (nach frontend/.node) – keine lokale Installation nötig.
    download = true
    version = "26.14.0"
}

val npmBuild = tasks.register<NpmTask>("npmBuild") {
    group = "build"
    description = "Baut das Frontend nach frontend/dist."
    dependsOn(tasks.npmInstall)
    args = listOf("run", "build")
    inputs.dir("src")
    inputs.files("index.html", "package.json", "package-lock.json", "tsconfig.json", "vite.config.ts")
    outputs.dir("dist")
}

tasks.register<NpmTask>("dev") {
    group = "application"
    description = "Startet den Vite-Dev-Server auf Port 5173."
    dependsOn(tasks.npmInstall)
    args = listOf("run", "dev")
}

tasks.assemble { dependsOn(npmBuild) }

tasks.clean { delete("dist") }
