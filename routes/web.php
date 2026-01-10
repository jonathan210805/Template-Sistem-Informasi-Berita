    <?php

    use App\Http\Controllers\BeritaController;
    use App\Http\Controllers\AuthController;
    use Illuminate\Support\Facades\Route;
    use Inertia\Inertia;
    use App\Http\Controllers\HeroController;
    use App\Http\Controllers\Auth\AuthenticatedSessionController;
    /*
    | ROUTE PUBLIC
    */

    Route::get('/', [BeritaController::class, 'Homepage'])->name('home');

    Route::get('/news', [BeritaController::class, 'index'])->name('news.index');
    Route::get('/news/{id}', [BeritaController::class, 'show'])->name('news.show');

    Route::get('/profil', fn () => Inertia::render('Profilepage'))->name('profil');


    /*
    ROUTE ADMIN 
    */

    Route::prefix('admin')->middleware(['auth', 'admin'])->group(function () {
        Route::get('/', [BeritaController::class, 'adminDashboard'])->name('admin.dashboard');
        Route::get('/news', [BeritaController::class, 'adminIndex'])->name('admin.news');
        Route::get('/news/create', [BeritaController::class, 'create'])->name('admin.news.create');
        Route::post('/news', [BeritaController::class, 'store'])->name('admin.news.store');
        Route::get('/news/{id}/edit', [BeritaController::class, 'edit'])->name('admin.news.edit');
        Route::put('/news/{id}', [BeritaController::class, 'update'])->name('admin.news.update');
        Route::delete('/news/{id}', [BeritaController::class, 'destroy'])->name('admin.news.destroy');
        Route::get('/users', fn () => Inertia::render('AdminUsers'))->name('admin.users');
        Route::get('/hero', [HeroController::class, 'index'])->name('admin.hero');
        Route::post('/hero', [HeroController::class, 'store'])->name('admin.hero.store');
        Route::delete('/hero/{id}', [HeroController::class, 'destroy'])->name('admin.hero.destroy');

    });

    // Public auth routes (login, register) 
    Route::prefix('admin')->group(function () {
        
        Route::get('/register', fn () => Inertia::render('auth/register'))->name('admin.register');
        // Login route is handled in auth.php
        Route::post('/logout', [AuthController::class, 'logout'])->name('admin.logout');
    });

    require __DIR__.'/settings.php';
    require __DIR__.'/auth.php';
