<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $careers = [
            [
                'name' => 'Desarrollo de Software',
                'slug' => 'desarrollo-software',
                'icon' => 'Code2',
                'tagline' => 'Tecnología',
                'description' => 'Formamos profesionales capaces de diseñar, desarrollar, probar y mantener aplicaciones informáticas y sistemas robustos.',
                'features' => "Aplica técnicas de investigación para innovar en el ámbito industrial.\nBrinda asistencia técnica en el diseño, modelamiento y gestión de bases de datos.\nDesarrolla aplicaciones desde el análisis y planificación hasta la implementación, pruebas y mantenimiento.\nOfrece soporte técnico en redes y equipos informáticos.\nDetermina requerimientos de proyectos de software, hardware y conectividad.\nAnaliza y verifica datos para la toma de decisiones.\nIntegra habilidades TIC, trabajo en equipo, liderazgo y gestión de proyectos.",
                'process' => "Título: Tecnólogo en Desarrollo de Software\nDuración: 4 períodos académicos\nModalidad: Presencial\nHorario: 17:00 – 22:00",
                'page' => <<<'MD'
## ¿De qué trata esta carrera?

Formar profesionales con pensamiento crítico, creativo y ético; capaces de analizar, diseñar, codificar e implementar sistemas informáticos mediante la aplicación de metodologías de software para satisfacer las necesidades del mercado; basados en la ciencia de la matemática aplicada, enfocada a fortalecer el sector de la tecnología y sus usuarios, difundiendo los avances tecnológicos y resolviendo por medio de la sistematización problemas presentados en las empresas y la sociedad en general.

MD,
                'faqs' => [
                    ['question' => '¿Cuál es el título que obtengo?', 'answer' => 'Tecnólogo en Desarrollo de Software.'],
                    ['question' => '¿Cuánto dura la carrera?', 'answer' => '4 períodos académicos.'],
                    ['question' => '¿Qué modalidad tiene?', 'answer' => 'Presencial, de 17:00 a 22:00.'],
                ],
                'sub_services' => [
                    ['title' => 'Desarrollo web y móvil', 'desc' => 'Construcción de aplicaciones modernas para web y dispositivos móviles.'],
                    ['title' => 'Bases de datos', 'desc' => 'Diseño, modelamiento y gestión de datos para proyectos reales.'],
                    ['title' => 'Soporte técnico', 'desc' => 'Instalación, configuración y mantenimiento de redes y equipos.'],
                    ['title' => 'Gestión de proyectos', 'desc' => 'Planificación, pruebas y documentación de productos de software.'],
                ],
                'cta' => ['title' => 'Estudiá Desarrollo de Software en el IST Sucúa', 'body' => 'Formá parte de la carrera que impulsa la transformación digital de la Amazonía.'],
                'image_id' => 1,
                'image_ids' => [1],
            ],
            [
                'name' => 'Agroecología',
                'slug' => 'agroecologia',
                'icon' => 'Sprout',
                'tagline' => 'Agropecuaria',
                'description' => 'Formamos profesionales en la producción agrícola sostenible, combinando ciencia, técnicas ecológicas y saberes ancestrales para garantizar la soberanía alimentaria.',
                'features' => "Aplica pensamiento crítico e innovador para organizar, planificar, producir y administrar unidades y sistemas agropecuarios.\nRespeta las particularidades culturales y el cuidado de la naturaleza.\nAplica principios ecológicos basados en el conocimiento científico y ancestral.\nRestaura ecosistemas degradados.",
                'process' => "Título: Tecnólogo Superior en Agroecología\nDuración: 4 períodos académicos\nModalidad: Presencial\nHorario: 17:00 – 22:00",
                'page' => <<<'MD'
## ¿De qué trata esta carrera?

Formar profesionales de tercer nivel superior tecnológico con competencias integrales para la aplicación de conocimientos y experiencias sobre la ecología en el diseño y gestión de agroecosistemas sostenibles de producción agrícola, pecuaria y forestal, aportando de manera ética, oportuna y eficiente a las exigencias ambientales, culturales, económicas y sociales del entorno.

MD,
                'faqs' => [
                    ['question' => '¿Cuál es el título que obtengo?', 'answer' => 'Tecnólogo Superior en Agroecología.'],
                    ['question' => '¿Cuánto dura la carrera?', 'answer' => '4 períodos académicos.'],
                    ['question' => '¿Qué modalidad tiene?', 'answer' => 'Presencial, de 17:00 a 22:00.'],
                ],
                'sub_services' => [
                    ['title' => 'Producción agroecológica', 'desc' => 'Diseño y manejo de sistemas productivos sostenibles.'],
                    ['title' => 'Gestión de fincas', 'desc' => 'Planificación y administración de unidades agropecuarias.'],
                    ['title' => 'Restauración de ecosistemas', 'desc' => 'Recuperación de suelos y espacios degradados.'],
                    ['title' => 'Asesoría rural', 'desc' => 'Acompañamiento técnico a productores y comunidades.'],
                ],
                'cta' => ['title' => 'Estudiá Agroecología en el IST Sucúa', 'body' => 'Construí un futuro sostenible para la Amazonía desde la producción responsable.'],
                'image_id' => 2,
                'image_ids' => [2],
            ],
            [
                'name' => 'Contabilidad y Asesoría Tributaria',
                'slug' => 'contabilidad-y-asesoria-tributaria',
                'icon' => 'Calculator',
                'tagline' => 'Empresarial',
                'description' => 'Formamos profesionales capaces de gestionar la información financiera y cumplir con las normativas fiscales de empresas públicas y privadas.',
                'features' => "Realiza todo el proceso contable en pequeñas y medianas empresas.\nAsiste en las áreas de contabilidad, finanzas, presupuestos, auditoría y tributación.\nValida los resultados de un ejercicio económico a través de la formulación de estados financieros.",
                'process' => "Título: Tecnólogo en Contabilidad y Asesoría Tributaria\nDuración: 4 períodos académicos\nModalidad: Presencial\nHorario: 17:00 – 22:00",
                'page' => <<<'MD'
## ¿De qué trata esta carrera?

El estudio del proceso contable y las variaciones del patrimonio a través del tiempo. El tecnólogo superior en Contabilidad analiza y registra las operaciones mercantiles de los entes económicos mediante las leyes tributarias, laborales y societarias, lo que da paso al movimiento patrimonial en los diferentes períodos contables.

MD,
                'faqs' => [
                    ['question' => '¿Cuál es el título que obtengo?', 'answer' => 'Tecnólogo en Contabilidad y Asesoría Tributaria.'],
                    ['question' => '¿Cuánto dura la carrera?', 'answer' => '4 períodos académicos.'],
                    ['question' => '¿Qué modalidad tiene?', 'answer' => 'Presencial, de 17:00 a 22:00.'],
                ],
                'sub_services' => [
                    ['title' => 'Contabilidad general', 'desc' => 'Registro y análisis de operaciones empresariales.'],
                    ['title' => 'Tributación', 'desc' => 'Cumplimiento de obligaciones fiscales y asesoría tributaria.'],
                    ['title' => 'Auditoría', 'desc' => 'Revisión y validación de estados financieros.'],
                    ['title' => 'Finanzas', 'desc' => 'Planificación y control de recursos económicos.'],
                ],
                'cta' => ['title' => 'Estudiá Contabilidad y Asesoría Tributaria en el IST Sucúa', 'body' => 'Formate para gestionar con rigor la información financiera de las organizaciones.'],
                'image_id' => 3,
                'image_ids' => [3],
            ],
            [
                'name' => 'Educación Inicial',
                'slug' => 'educacion-inicial',
                'icon' => 'Blocks',
                'tagline' => 'Educación',
                'description' => 'Formamos profesionales expertos en el desarrollo integral de niños de 0 a 6 años, con estimulación temprana, metodologías lúdicas y neurociencia educativa.',
                'features' => "Diseña planificaciones curriculares adaptadas a los distintos niveles y edades de la Educación Inicial, integrando las TIC.\nAplica estrategias de juego y estimulación temprana para potenciar el desarrollo psicomotriz, cognitivo y del lenguaje.\nAsiste en la detección oportuna de necesidades educativas especiales y brinda estrategias de apoyo y seguimiento inclusivo.\nFomenta el vínculo familia-comunidad-institución, asesorando a las familias en prácticas de crianza positiva y corresponsable.\nGestiona y coordina programas y proyectos educativos en Centros de Desarrollo Infantil (CDI), instituciones educativas fiscales o privadas y programas de atención domiciliaria.",
                'process' => "Título: Tecnólogo en Educación Inicial\nDuración: 4 períodos académicos\nModalidad: Dual\nHorario: 17:00 – 22:00",
                'page' => <<<'MD'
## ¿De qué trata esta carrera?

El estudio de los procesos de desarrollo integral del niño y la niña desde la gestación hasta los 5 años de edad. El Tecnólogo Superior en Educación Inicial planifica, ejecuta y evalúa experiencias de aprendizaje significativas, inclusivas e innovadoras, integrando metodologías activas y el uso estratégico de herramientas tecnológicas y didácticas, conforme a las normativas vigentes, para garantizar el bienestar, el respeto a la diversidad y el máximo potencial de la primera infancia en diversos contextos.

MD,
                'faqs' => [
                    ['question' => '¿Cuál es el título que obtengo?', 'answer' => 'Tecnólogo en Educación Inicial.'],
                    ['question' => '¿Cuánto dura la carrera?', 'answer' => '4 períodos académicos.'],
                    ['question' => '¿Qué modalidad tiene?', 'answer' => 'Dual, de 17:00 a 22:00.'],
                ],
                'sub_services' => [
                    ['title' => 'Docencia en Educación Inicial', 'desc' => 'Acompañamiento pedagógico de niños y niñas de 0 a 6 años.'],
                    ['title' => 'Centros de Desarrollo Infantil', 'desc' => 'Gestión de espacios de cuidado y aprendizaje.'],
                    ['title' => 'Estimulación temprana', 'desc' => 'Estrategias para el desarrollo integral en la primera infancia.'],
                    ['title' => 'Gestión educativa', 'desc' => 'Coordinación de programas y proyectos educativos.'],
                ],
                'cta' => ['title' => 'Estudiá Educación Inicial en el IST Sucúa', 'body' => 'Formate para acompañar los primeros años de vida y transformar comunidades.'],
                'image_id' => 4,
                'image_ids' => [4],
            ],
        ];

        foreach ($careers as $career) {
            Service::create([
                ...$career,
                'projects' => 0,
                'parent_service_id' => null,
            ]);
        }
    }
}
