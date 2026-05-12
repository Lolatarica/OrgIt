// lib.rs — configura y arranca la app Tauri
// Tauri actúa como "contenedor nativo" que muestra nuestra app React adentro

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .run(tauri::generate_context!())
        .expect("error al iniciar la aplicación");
}
