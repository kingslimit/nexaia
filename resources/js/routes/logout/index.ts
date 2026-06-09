import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\User\Auth\AuthController::post
 * @see app/Http/Controllers/User/Auth/AuthController.php:43
 * @route '/logout'
 */
export const post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: post.url(options),
    method: 'post',
})

post.definition = {
    methods: ["post"],
    url: '/logout',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\User\Auth\AuthController::post
 * @see app/Http/Controllers/User/Auth/AuthController.php:43
 * @route '/logout'
 */
post.url = (options?: RouteQueryOptions) => {
    return post.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Auth\AuthController::post
 * @see app/Http/Controllers/User/Auth/AuthController.php:43
 * @route '/logout'
 */
post.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: post.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\User\Auth\AuthController::post
 * @see app/Http/Controllers/User/Auth/AuthController.php:43
 * @route '/logout'
 */
    const postForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: post.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\User\Auth\AuthController::post
 * @see app/Http/Controllers/User/Auth/AuthController.php:43
 * @route '/logout'
 */
        postForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: post.url(options),
            method: 'post',
        })
    
    post.form = postForm
const logout = {
    post: Object.assign(post, post),
}

export default logout