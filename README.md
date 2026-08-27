# Sistema de Inscripciones - Universidad de Palermo (Prueba Tecnica)

Sistema web completo para la inscripcion de alumnos y un panel de administracion privado con proteccion de acceso. El diseno visual esta alineado a la identidad institucional de la UP.
## Tecnologias Utilizadas
* Frontend: HTML5, CSS3 (Custom Responsive), Vanilla JavaScript.
* Backend: Perl (CGI).
* Base de Datos: PostgreSQL 14.
* Servidor Web: Apache 2.4.
* Infraestructura: Docker & Docker Compose.

## Requisitos Previos
Para ejecutar este proyecto, el sistema debe tener instalado:
* Docker
* Docker Compose (v2)

## Instrucciones de Ejecucion

1. Descomprimir el archivo .zip y abrir una terminal  apuntando a la carpeta raiz del proyecto.
2. Construir y levantar los contenedores ejecutando el siguiente comando:

        docker compose up --build -d

3. Esperar unos segundos a que la base de datos se inicialice.
4. Acceder al sistema desde cualquier navegador web:
   * Formulario Publico: http://localhost:8080
   * Panel de Administracion (ABM): http://localhost:8080/admin/

## Credenciales de Acceso
El area de administracion esta protegida mediante HTTP Basic Auth (.htaccess). 
* Usuario: admin
* Contrasena: admin123

## Detener y Limpiar el Entorno
Para apagar el servidor y borrar la base de datos temporal, ejecutar:

    docker compose down -v