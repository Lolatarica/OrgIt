// main.rs — punto de entrada de la app de escritorio
// #![cfg_attr...] evita que aparezca una ventana de consola en Windows (solo en build final)
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    app_lib::run()
}
