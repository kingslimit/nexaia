import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\User\Chat\ChatController::post
 * @see app/Http/Controllers/User/Chat/ChatController.php:33
 * @route '/ask'
 */
export const post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: post.url(options),
    method: 'post',
})

post.definition = {
    methods: ["post"],
    url: '/ask',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\User\Chat\ChatController::post
 * @see app/Http/Controllers/User/Chat/ChatController.php:33
 * @route '/ask'
 */
post.url = (options?: RouteQueryOptions) => {
    return post.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Chat\ChatController::post
 * @see app/Http/Controllers/User/Chat/ChatController.php:33
 * @route '/ask'
 */
post.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: post.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\User\Chat\ChatController::post
 * @see app/Http/Controllers/User/Chat/ChatController.php:33
 * @route '/ask'
 */
    const postForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: post.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\User\Chat\ChatController::post
 * @see app/Http/Controllers/User/Chat/ChatController.php:33
 * @route '/ask'
 */
        postForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: post.url(options),
            method: 'post',
        })
    
    post.form = postForm
const ask = {
    post: Object.assign(post, post),
}

export default ask