<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class StorageSeeder extends Seeder
{
    public function run(): void
    {
        // aqui vamos a copiar los archivos de /database/seeders/assets a /storage/app/public/
        // pero primero debemos verificar si ya existen, para borrar los que ya existen y luego copiar los nuevos
        $originPath = database_path('seeders/assets');
        $destinationPath = storage_path('app/public');
        if (!file_exists($originPath) || !is_dir($originPath)) {
            echo "Assets directory does not exist or is not a directory: $originPath\n";
            return;
        }
        $hasExistingFiles = is_dir($destinationPath) && count(array_diff(scandir($destinationPath), ['.', '..'])) > 0;
        if ($hasExistingFiles) echo $this->deleteDirectory($destinationPath) . " existing files deleted from storage.\n";
        echo $this->copyDirectory($originPath, $destinationPath) . " files copied successfully.\n";
        // para probar mientras desarrollamos usamos el comando "php artisan db:seed --class=StorageSeeder"
    }
    public function copyDirectory(string $origin, string $destination, int $countCopiedFiles = 0): int
    {
        if (!file_exists($destination)) mkdir($destination, 0755, true);
        foreach (scandir($origin) as $item) {
            if ($item == '.' || $item == '..') continue;
            $originItem = $origin . DIRECTORY_SEPARATOR . $item;
            $destinationItem = $destination . DIRECTORY_SEPARATOR . $item;
            if (is_dir($originItem)) {
                $countCopiedFiles = $this->copyDirectory($originItem, $destinationItem, $countCopiedFiles);
            } else {
                copy($originItem, $destinationItem);
                $countCopiedFiles++;
            }
        }
        return $countCopiedFiles;
    }
    public function deleteDirectory(string $dir, int $countDeletedFiles = 0, bool $isRoot = true): int
    {
        if (!file_exists($dir)) return $countDeletedFiles;
        if (!is_dir($dir)) {
            unlink($dir);
            return $countDeletedFiles + 1;
        }
        foreach (scandir($dir) as $item) {
            if ($item == '.' || $item == '..') continue;
            $countDeletedFiles = $this->deleteDirectory($dir . DIRECTORY_SEPARATOR . $item, $countDeletedFiles, false);
        }
        if (!$isRoot) rmdir($dir);
        return $countDeletedFiles;
    }
}
