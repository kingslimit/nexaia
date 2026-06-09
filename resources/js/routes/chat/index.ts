import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\User\Chat\ChatController::deleteMethod
 * @see app/Http/Controllers/User/Chat/ChatController.php:89
 * @route '/chat/{chat_id}'
 */
export const deleteMethod = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})

deleteMethod.definition = {
    methods: ["delete"],
    url: '/chat/{chat_id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\User\Chat\ChatController::deleteMethod
 * @see app/Http/Controllers/User/Chat/ChatController.php:89
 * @route '/chat/{chat_id}'
 */
deleteMethod.url = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return deleteMethod.definition.url
            .replace('{chat_id}', parsedArgs.chat_id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Chat\ChatController::deleteMethod
 * @see app/Http/Controllers/User/Chat/ChatController.php:89
 * @route '/chat/{chat_id}'
 */
deleteMethod.delete = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\User\Chat\ChatController::deleteMethod
 * @see app/Http/Controllers/User/Chat/ChatController.php:89
 * @route '/chat/{chat_id}'
 */
    const deleteMethodForm = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: deleteMethod.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\User\Chat\ChatController::deleteMethod
 * @see app/Http/Controllers/User/Chat/ChatController.php:89
 * @route '/chat/{chat_id}'
 */
        deleteMethodForm.delete = (args: { chat_id: string | number } | [chat_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: deleteMethod.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    deleteMethod.form = deleteMethodForm
const chat = {
    delete: Object.assign(deleteMethod, deleteMethod),
}

export default chat