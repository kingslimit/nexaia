<?php




use App\Helpers\SendEmail;
use App\Http\Controllers\User\Auth\AuthController;
use App\Http\Controllers\User\Chat\ChatController;
use App\Http\Controllers\User\Home\HomeController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;


Route::middleware('auth')->group(function () {

    Route::post('/logout', [AuthController::class, 'Logout'])->name('logout.post');
    Route::get('/', [HomeController::class, 'HomeView'])->name('home');
    Route::get('/chat/{chat_id}', [ChatController::class, 'ChatView'])->name('chat');
    Route::delete('/chat/{chat_id}', [ChatController::class, 'destroy'])->name('chat.delete');
    Route::post('/ask', [ChatController::class, 'ask'])->name('ask.post');


});

Route::middleware('guest')->group(function () {

    Route::get('/login', [AuthController::class, 'LoginView'])->name('login');
    Route::post('/login', [AuthController::class, 'Login'])->name('login.post');


    Route::get('/register', [AuthController::class, 'RegisterView'])->name('register');
    Route::post('/register', [AuthController::class, 'Register'])->name('register.post');

});


