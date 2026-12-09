<?php

namespace App\Services\Session;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\ImageManager;
use \Intervention\Image\Drivers\Gd\Driver;
use Intervention\Image\Encoders\JpegEncoder;
use Intervention\Image\Encoders\PngEncoder;
use Intervention\Image\Encoders\GifEncoder;
use Intervention\Image\Encoders\WebpEncoder;

class FileUploadService
{
    public static function upload(Request $request, $name, $path, $oldFileName = null, $optimizeImageSize = null)
    {
        $data = $request->all();
        if ($request->hasFile($name) && $request->file($name)->isValid()) {
            $fileName = basename($request->file($name)->store($path, 'public'));
            if (!!$oldFileName) Storage::disk('public')->delete($path . '/' . $oldFileName);
            $data[$name] = $fileName;
        } else $data[$name] = $oldFileName;
        if (!!$optimizeImageSize) self::optimizeImage($path . '/' . $data[$name], $optimizeImageSize);
        return $data;
    }
    public static function delete($path, $fileName)
    {
        if (Storage::disk('public')->exists($path . '/' . $fileName))
            return Storage::disk('public')->delete($path . '/' . $fileName);
    }

    private static function optimizeImage($publicPath, $maxSizeKB = 70)
    {
        $maxSize = $maxSizeKB * 1024; // en bytes
        $absolutePath = Storage::disk('public')->path($publicPath);
        $manager = new ImageManager(new Driver());
        $image = $manager->read($absolutePath);
        $extension = strtolower(pathinfo($absolutePath, PATHINFO_EXTENSION));
        $encoderClass = [
            'png' => PngEncoder::class,
            'gif' => GifEncoder::class,
            'webp' => WebpEncoder::class,
            'jpeg' => JpegEncoder::class,
            'jpg' => JpegEncoder::class,
        ][$extension] ?? null;
        if (!$encoderClass) return;
        $quality = 90;
        do {
            $encoder = new $encoderClass(quality: $quality);
            $encodedImage = $image->encode($encoder); // devuelve un string con los bytes
            $image->encode($encoder);
            $quality -= 5;
        } while (strlen($encodedImage) > $maxSize && $quality > 10);
        file_put_contents($absolutePath, $encodedImage);
    }
}
