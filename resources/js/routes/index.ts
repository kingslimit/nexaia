import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../wayfinder'
/**
* @see \App\Http\Controllers\User\Home\HomeController::home
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
export const home = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

home.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\User\Home\HomeController::home
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
home.url = (options?: RouteQueryOptions) => {
    return home.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Home\HomeController::home
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
home.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\User\Home\HomeController::home
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
home.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: home.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\User\Home\HomeController::home
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
    const homeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: home.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\User\Home\HomeController::home
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
        homeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: home.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\User\Home\HomeController::home
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
        homeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: home.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    home.form = homeForm
/**
* @see \App\Http\Controllers\User\Chat\ChatController::chat
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
export const chat = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chat.url(args, options),
    method: 'get',
})

chat.definition = {
    methods: ["get","head"],
    url: '/chat/{chat_id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\User\Chat\ChatController::chat
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
chat.url = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return chat.definition.url
            .replace('{chat_id}', parsedArgs.chat_id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Chat\ChatController::chat
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
chat.get = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chat.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\User\Chat\ChatController::chat
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
chat.head = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: chat.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\User\Chat\ChatController::chat
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
    const chatForm = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: chat.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\User\Chat\ChatController::chat
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
        chatForm.get = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: chat.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\User\Chat\ChatController::chat
 * @see app/Http/Controllers/User/Chat/ChatController.php:16
 * @route '/chat/{chat_id}'
 */
        chatForm.head = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: chat.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    chat.form = chatForm
/**
* @see \App\Http\Controllers\User\Auth\AuthController::login
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
export const login = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

login.definition = {
    methods: ["get","head"],
    url: '/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\User\Auth\AuthController::login
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Auth\AuthController::login
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
login.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\User\Auth\AuthController::login
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
login.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: login.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\User\Auth\AuthController::login
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
    const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: login.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\User\Auth\AuthController::login
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
        loginForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: login.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\User\Auth\AuthController::login
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
        loginForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: login.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    login.form = loginForm
/**
* @see \App\Http\Controllers\User\Auth\AuthController::register
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
export const register = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: register.url(options),
    method: 'get',
})

register.definition = {
    methods: ["get","head"],
    url: '/register',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\User\Auth\AuthController::register
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
register.url = (options?: RouteQueryOptions) => {
    return register.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Auth\AuthController::register
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
register.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: register.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\User\Auth\AuthController::register
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
register.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: register.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\User\Auth\AuthController::register
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
    const registerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: register.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\User\Auth\AuthController::register
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
        registerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: register.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\User\Auth\AuthController::register
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
        registerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: register.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    register.form = registerForm