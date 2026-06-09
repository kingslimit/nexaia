import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\User\Auth\AuthController::Logout
 * @see app/Http/Controllers/User/Auth/AuthController.php:43
 * @route '/logout'
 */
export const Logout = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: Logout.url(options),
    method: 'post',
})

Logout.definition = {
    methods: ["post"],
    url: '/logout',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\User\Auth\AuthController::Logout
 * @see app/Http/Controllers/User/Auth/AuthController.php:43
 * @route '/logout'
 */
Logout.url = (options?: RouteQueryOptions) => {
    return Logout.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Auth\AuthController::Logout
 * @see app/Http/Controllers/User/Auth/AuthController.php:43
 * @route '/logout'
 */
Logout.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: Logout.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\User\Auth\AuthController::Logout
 * @see app/Http/Controllers/User/Auth/AuthController.php:43
 * @route '/logout'
 */
    const LogoutForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: Logout.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\User\Auth\AuthController::Logout
 * @see app/Http/Controllers/User/Auth/AuthController.php:43
 * @route '/logout'
 */
        LogoutForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: Logout.url(options),
            method: 'post',
        })
    
    Logout.form = LogoutForm
/**
* @see \App\Http\Controllers\User\Auth\AuthController::LoginView
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
export const LoginView = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: LoginView.url(options),
    method: 'get',
})

LoginView.definition = {
    methods: ["get","head"],
    url: '/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\User\Auth\AuthController::LoginView
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
LoginView.url = (options?: RouteQueryOptions) => {
    return LoginView.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Auth\AuthController::LoginView
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
LoginView.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: LoginView.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\User\Auth\AuthController::LoginView
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
LoginView.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: LoginView.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\User\Auth\AuthController::LoginView
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
    const LoginViewForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: LoginView.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\User\Auth\AuthController::LoginView
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
        LoginViewForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: LoginView.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\User\Auth\AuthController::LoginView
 * @see app/Http/Controllers/User/Auth/AuthController.php:20
 * @route '/login'
 */
        LoginViewForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: LoginView.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    LoginView.form = LoginViewForm
/**
* @see \App\Http\Controllers\User\Auth\AuthController::Login
 * @see app/Http/Controllers/User/Auth/AuthController.php:49
 * @route '/login'
 */
export const Login = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: Login.url(options),
    method: 'post',
})

Login.definition = {
    methods: ["post"],
    url: '/login',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\User\Auth\AuthController::Login
 * @see app/Http/Controllers/User/Auth/AuthController.php:49
 * @route '/login'
 */
Login.url = (options?: RouteQueryOptions) => {
    return Login.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Auth\AuthController::Login
 * @see app/Http/Controllers/User/Auth/AuthController.php:49
 * @route '/login'
 */
Login.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: Login.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\User\Auth\AuthController::Login
 * @see app/Http/Controllers/User/Auth/AuthController.php:49
 * @route '/login'
 */
    const LoginForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: Login.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\User\Auth\AuthController::Login
 * @see app/Http/Controllers/User/Auth/AuthController.php:49
 * @route '/login'
 */
        LoginForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: Login.url(options),
            method: 'post',
        })
    
    Login.form = LoginForm
/**
* @see \App\Http\Controllers\User\Auth\AuthController::RegisterView
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
export const RegisterView = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: RegisterView.url(options),
    method: 'get',
})

RegisterView.definition = {
    methods: ["get","head"],
    url: '/register',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\User\Auth\AuthController::RegisterView
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
RegisterView.url = (options?: RouteQueryOptions) => {
    return RegisterView.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Auth\AuthController::RegisterView
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
RegisterView.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: RegisterView.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\User\Auth\AuthController::RegisterView
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
RegisterView.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: RegisterView.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\User\Auth\AuthController::RegisterView
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
    const RegisterViewForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: RegisterView.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\User\Auth\AuthController::RegisterView
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
        RegisterViewForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: RegisterView.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\User\Auth\AuthController::RegisterView
 * @see app/Http/Controllers/User/Auth/AuthController.php:15
 * @route '/register'
 */
        RegisterViewForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: RegisterView.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    RegisterView.form = RegisterViewForm
/**
* @see \App\Http\Controllers\User\Auth\AuthController::Register
 * @see app/Http/Controllers/User/Auth/AuthController.php:24
 * @route '/register'
 */
export const Register = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: Register.url(options),
    method: 'post',
})

Register.definition = {
    methods: ["post"],
    url: '/register',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\User\Auth\AuthController::Register
 * @see app/Http/Controllers/User/Auth/AuthController.php:24
 * @route '/register'
 */
Register.url = (options?: RouteQueryOptions) => {
    return Register.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Auth\AuthController::Register
 * @see app/Http/Controllers/User/Auth/AuthController.php:24
 * @route '/register'
 */
Register.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: Register.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\User\Auth\AuthController::Register
 * @see app/Http/Controllers/User/Auth/AuthController.php:24
 * @route '/register'
 */
    const RegisterForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: Register.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\User\Auth\AuthController::Register
 * @see app/Http/Controllers/User/Auth/AuthController.php:24
 * @route '/register'
 */
        RegisterForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: Register.url(options),
            method: 'post',
        })
    
    Register.form = RegisterForm
const AuthController = { Logout, LoginView, Login, RegisterView, Register }

export default AuthController