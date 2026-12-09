<?php

namespace App\Traits;

trait HasTranslatableAttributes
{
    // Variable de instancia para forzar valores crudos
    protected $forceRawValues = false;

    public function getAttribute($key)
    {
        // Obtener el valor del atributo original
        $value = parent::getAttribute($key);
        // Si esta instancia debe devolver valores crudos, devolver sin procesar
        if ($this->forceRawValues) return $value;
        // Procesar el valor si contiene traducciones en formato t()
        if (is_string($value) && strpos($value, "t(") !== false) return $this->processTranslatableText($value);
        return $value;
    }

    public function attributesToArray()
    {
        $attributes = parent::attributesToArray();
        // Si esta instancia debe devolver valores crudos, devolver sin procesar
        if ($this->forceRawValues) return $attributes;
        // Procesar traducciones en todos los atributos
        foreach ($attributes as $key => $value) {
            if (is_string($value) && strpos($value, "t(") !== false) $attributes[$key] = $this->processTranslatableText($value);
        }
        return $attributes;
    }

    // Procesa el texto que contiene traducciones en formato t('es','en')
    protected function processTranslatableText($text, $locale = null)
    {
        if (!$locale) $locale = app()->getLocale();

        // Usar la misma lógica que en JavaScript para manejar apóstrofes internos
        // El modificador 's' hace que el punto (.) coincida también con saltos de línea
        return preg_replace_callback(
            "/t\('(.*?)','(.*?)'\)/s",
            function ($matches) use ($locale) {
                $spanish = $matches[1];
                $english = $matches[2];
                // Si ambos están vacíos, retornar vacío
                if (empty($spanish) && empty($english)) return '';
                // Si uno está vacío, retornar el que tiene contenido
                if (empty($spanish)) return $english;
                if (empty($english)) return $spanish;
                // Retornar según el locale
                return $locale === 'en' ? $english : $spanish;
            },
            $text
        );
    }

    // Método estático para ejecutar consultas con valores crudos
    public static function getAllRaw()
    {
        $results = static::all();
        $results->each(fn($model) => $model->forceRawValues = true);
        return $results;
    }

    // Método estático para cargar relaciones con valores crudos
    public static function withRaw($relations)
    {
        $results = static::with($relations)->get();
        // Marcar cada modelo para devolver valores crudos
        $results->each(function ($model) use ($relations) {
            $model->forceRawValues = true;
            // También marcar las relaciones cargadas
            $model->markRelationsAsRaw($relations);
        });
        return $results;
    }

    // Método de instancia para cargar relaciones con valores crudos
    public function loadRaw($relations)
    {
        $this->load($relations);
        $this->forceRawValues = true;
        $this->markRelationsAsRaw($relations);
        return $this;
    }

    // Método para marcar las relaciones como raw
    protected function markRelationsAsRaw($relations)
    {
        if (is_string($relations)) {
            $relations = [$relations];
        }

        foreach ($relations as $relation) {
            if ($this->relationLoaded($relation)) {
                $relationValue = $this->getRelation($relation);

                if ($relationValue instanceof \Illuminate\Database\Eloquent\Collection) {
                    $relationValue->each(function ($model) {
                        if (method_exists($model, 'setForceRawValues')) {
                            $model->setForceRawValues(true);
                        }
                    });
                } elseif ($relationValue && method_exists($relationValue, 'setForceRawValues')) {
                    $relationValue->setForceRawValues(true);
                }
            }
        }
    }

    // Método para establecer el flag forceRawValues
    public function setForceRawValues($value = true)
    {
        $this->forceRawValues = $value;
        return $this;
    }
}
