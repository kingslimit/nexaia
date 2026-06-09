import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\User\Auth\AuthController::post
 * @see app/Http/Controllers/User/Auth/AuthController.php:24
 * @route '/register'
 */
export const post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: post.url(options),
    method: 'post',
})

post.definition = {
    methods: ["post"],
    url: '/register',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\User\Auth\AuthController::post
 * @see app/Http/Controllers/User/Auth/AuthController.php:24
 * @route '/register'
 */
post.url = (options?: RouteQueryOptions) => {
    return post.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Auth\AuthController::post
 * @see app/Http/Controllers/User/Auth/AuthController.php:24
 * @route '/register'
 */
post.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: post.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\User\Auth\AuthController::post
 * @see app/Http/Controllers/User/Auth/AuthController.php:24
 * @route '/register'
 */
    const postForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: post.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\User\Auth\AuthController::post
 * @see app/Http/Controllers/User/Auth/AuthController.php:24
 * @route '/register'
 */
        postForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: post.url(options),
            method: 'post',
        })
    
    post.form = postForm
const register = {
    post: Object.assign(post, post),
}

export default register