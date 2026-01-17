/**
 * Clase GhibliAPI que encapsula el consumo del servicio REST 
 */
class GhibliAPI {
    constructor() {
        // Endpoint oficial actualizado (el de herokuapp es legado)
        this.url = "https://ghibliapi.vercel.app/films";
        this.cache = null;
    }

    /**
     * Obtiene la información del endpoint de forma asíncrona 
     */
    async obtenerDatos() {
        if (this.cache) return this.cache;
        try {
            const response = await fetch(this.url);
            this.cache = await response.json();
            return this.cache;
        } catch (error) {
            console.error("Error al conectar con la API:", error);
        }
    }

    // Listar todos los títulos y su respectivo director 
    async listarTitulosDirectores() {
        const datos = await this.obtenerDatos();
        console.log("--- Títulos y Directores ---");
        datos.forEach(p => console.log(`Película: ${p.title} | Director: ${p.director}`));
    }

    // Listar el título y el año de todas las películas 
    async listarTitulosAnios() {
        const datos = await this.obtenerDatos();
        console.log("--- Títulos y Años ---");
        datos.forEach(p => console.log(`Película: ${p.title} | Año: ${p.release_date}`));
    }

    // Facilitar un prompt para ingresar un año y mostrar películas de ese año 
    async buscarPorAnio(anio) {
        const datos = await this.obtenerDatos();
        const filtradas = datos.filter(p => p.release_date === anio);
        console.log(`--- Películas del año ${anio} ---`);
        if (filtradas.length > 0) {
            filtradas.forEach(p => console.log(p.title));
        } else {
            console.log("No se encontraron películas para ese año.");
        }
    }

    // Listar el título y la descripción de todas las películas 
    async listarTitulosDescripciones() {
        const datos = await this.obtenerDatos();
        console.log("--- Títulos y Descripciones ---");
        datos.forEach(p => console.log(`Título: ${p.title}\nDescripción: ${p.description}\n---`));
    }

    // Listar el id de todas las películas 
    async listarIds() {
        const datos = await this.obtenerDatos();
        console.log("--- IDs de Películas ---");
        datos.forEach(p => console.log(`ID: ${p.id} | Película: ${p.title}`));
    }
}