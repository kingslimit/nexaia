<?php

namespace App\Http\Controllers\User\Chat;

use App\Http\Controllers\Controller;
use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ChatController extends Controller
{

    public function ChatView(Request $request, string $id)
    {

        $chat = $request->user()->chats()->find($id);

        if (!$chat) {
            return redirect()->route('home');
        }

        $messages = $chat->messages()->select(['message', 'sender', 'id'])->orderBy('created_at', 'desc')->paginate(10);

        return Inertia::render('Chat', [
            'messages' => Inertia::scroll(fn() => $messages),
            'chat_id' => $chat->id,
        ]);
    }

    public function ask(Request $request)
    {
        $user = Auth::user();

        $request->validate([
            'message' => 'required|string',
            'model' => 'required|string',
            'chat_id' => 'nullable|exists:chats,id',
        ]);

        $response = Http::timeout(0)->post(config('app.chat_url') . '/api/generate', [
            'model' => $request->model,
            'prompt' => $request->message,
            'stream' => false,
        ]);

        // if chat_id exists => use existing chat, else => create a new chat
        if ($request->filled('chat_id')) {
            $chat = $user->chats()->find($request->chat_id);

            if (!$chat) {
                return redirect()->route('home');
            }
        } else {
            $chat = $user->chats()->create([
                'name' => Str::limit(trim($request->message), 30),
            ]);
        }

        $data = $response->json();

        if ($response->getStatusCode() == 200) {
            $chat->messages()->create([
                'message' => $data['response'],
                'sender' => 'bot',
            ]);
        } else {
            $chat->messages()->create([
                'message' => 'Something went wrong',
                'sender' => 'bot',
            ]);
        }

        $chat->messages()->create([
            'message' => $request->message,
            'sender' => 'user',
        ]);

        // if new chat created => go to chat route, else => back
        if (!$request->filled('chat_id')) {
            return redirect()->route('chat', $chat->id);
        }

        return redirect()->back();
    }

    public function destroy(Request $request, string $id)
    {
        $chat = $request->user()->chats()->find($id);

        if ($chat) {
            $chat->delete();
        }

        return redirect()->route('home');
    }

}
