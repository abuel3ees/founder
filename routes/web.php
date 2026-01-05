<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

/*
|--------------------------------------------------------------------------
| Public Pages
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return Inertia::render('pages', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('/careers', function () {
    return Inertia::render('careers/careers');
})->name('careers');

Route::get('/quiz', function () {
    return Inertia::render('quiz/quiz');
})->name('quiz');

Route::get('/pathways', function () {
    return Inertia::render('pathways/pathways');
})->name('pathways');

/*
|--------------------------------------------------------------------------
| Authenticated Pages
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('dashboard'); // only if this exists
    })->name('dashboard');
});

/*
|--------------------------------------------------------------------------
| Extra Routes
|--------------------------------------------------------------------------
*/

require __DIR__ . '/settings.php';
