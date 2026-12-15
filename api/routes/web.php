<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'service' => "Portfolio API",
        'status' => "online",
        'timestamp' => now()->toIso8601String()
    ]);
});

?>