import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\User\Chat\ChatController::ChatView
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
export const ChatView = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ChatView.url(args, options),
    method: 'get',
})

ChatView.definition = {
    methods: ["get","head"],
    url: '/chat/{chat_id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\User\Chat\ChatController::ChatView
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
ChatView.url = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { chat_id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    chat_id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        chat_id: args.chat_id,
                }

    return ChatView.definition.url
            .replace('{chat_id}', parsedArgs.chat_id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Chat\ChatController::ChatView
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
ChatView.get = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ChatView.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\User\Chat\ChatController::ChatView
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
ChatView.head = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ChatView.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\User\Chat\ChatController::ChatView
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
    const ChatViewForm = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: ChatView.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\User\Chat\ChatController::ChatView
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
        ChatViewForm.get = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: ChatView.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\User\Chat\ChatController::ChatView
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
        ChatViewForm.head = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: ChatView.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    ChatView.form = ChatViewForm
/**
* @see \App\Http\Controllers\User\Chat\ChatController::destroy
 * @see app/Http/Controllers/User/Chat/ChatController.php:89
 * @route '/chat/{chat_id}'
 */
export const destroy = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/chat/{chat_id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\User\Chat\ChatController::destroy
 * @see app/Http/Controllers/User/Chat/ChatController.php:89
 * @route '/chat/{chat_id}'
 */
destroy.url = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { chat_id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    chat_id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        chat_id: args.chat_id,
                }

    return destroy.definition.url
            .replace('{chat_id}', parsedArgs.chat_id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Chat\ChatController::destroy
 * @see app/Http/Controllers/User/Chat/ChatController.php:89
 * @route '/chat/{chat_id}'
 */
destroy.delete = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\User\Chat\ChatController::destroy
 * @see app/Http/Controllers/User/Chat/ChatController.php:89
 * @route '/chat/{chat_id}'
 */
    const destroyForm = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\User\Chat\ChatController::destroy
 * @see app/Http/Controllers/User/Chat/ChatController.php:89
 * @route '/chat/{chat_id}'
 */
        destroyForm.delete = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
/**
* @see \App\Http\Controllers\User\Chat\ChatController::ask
 * @see app/Http/Controllers/User/Chat/ChatController.php:33
 * @route '/ask'
 */
export const ask = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: ask.url(options),
    method: 'post',
})

ask.definition = {
    methods: ["post"],
    url: '/ask',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\User\Chat\ChatController::ask
 * @see app/Http/Controllers/User/Chat/ChatController.php:33
 * @route '/ask'
 */
ask.url = (options?: RouteQueryOptions) => {
    return ask.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Chat\ChatController::ask
 * @see app/Http/Controllers/User/Chat/ChatController.php:33
 * @route '/ask'
 */
ask.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: ask.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\User\Chat\ChatController::ask
 * @see app/Http/Controllers/User/Chat/ChatController.php:33
 * @route '/ask'
 */
    const askForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: ask.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\User\Chat\ChatController::ask
 * @see app/Http/Controllers/User/Chat/ChatController.php:33
 * @route '/ask'
 */
        askForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: ask.url(options),
            method: 'post',
        })
    
    ask.form = askForm
const ChatController = { ChatView, destroy, ask }

export default ChatController