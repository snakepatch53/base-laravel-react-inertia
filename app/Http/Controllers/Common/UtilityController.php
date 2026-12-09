<?php

namespace App\Http\Controllers\Common;

use App\Http\Controllers\Controller;
use App\Models\ChatMessage;
use App\Services\Common\CaptchaService;
use App\Services\Common\GoogleService;
use App\Services\Common\InfoFormatService;
use App\Services\LBSupportAPI;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Response;

class UtilityController extends Controller
{
    public function get_file($any)
    {
        $path = storage_path("app/public/" . $any);
        if (!file_exists($path)) return abort(404);
        return Response::file($path);
    }

    public function set_locale(Request $request)
    {
        $locale = $request->input('locale');
        if (in_array($locale, ['es', 'en'])) session(['locale' => $locale]);
        return back();
    }

    public function get_reviews()
    {
        // $reviews = LBSupportAPI::get_reviews() ?: [];
        $reviews = GoogleService::getReviews();
        return response()->json($reviews);
    }

    public function get_captcha()
    {
        return CaptchaService::get_captcha();
    }

    // chat message
    public function chat_message_new(Request $request)
    {
        [, $info] = InfoFormatService::format();
        $request->validate(['session_id' => 'required|string', 'message' => 'required|string|max:1000']);
        ChatMessage::create(['session_id' => $request->input('session_id'), 'content' => $request->input('message')]);
        $messages = ChatMessage::where('session_id', $request->input('session_id'))->orderBy('id')->get()->take(-5);
        $messages = [
            ['role' => 'system', 'content' => $info['prompt_chat_ia']],
            ...$messages->map(fn($m) => ['role' => $m->role, 'content' => $m->content])->toArray(),
            ['role' => 'user', 'content' => $request->input('message')],
        ];
        $response = LBSupportAPI::ia($messages);
        if (!$response) ChatMessage::create(['session_id' => $request->input('session_id'), 'role' => 'assistant', 'content' => 'Lo siento, no puedo responder en este momento. Por favor, inténtalo de nuevo más tarde.']);
        else ChatMessage::create(['session_id' => $request->input('session_id'), 'role' => 'assistant', 'content' => $response['message']]);
        return back();
    }
    public function chat_message_delete(Request $request)
    {
        $request->validate(['session_id' => 'required|string']);
        ChatMessage::where('session_id', $request->input('session_id'))->delete();
        return back();
    }
}
