import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\User\Home\HomeController::HomeView
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
export const HomeView = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: HomeView.url(options),
    method: 'get',
})

HomeView.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\User\Home\HomeController::HomeView
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
HomeView.url = (options?: RouteQueryOptions) => {
    return HomeView.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\User\Home\HomeController::HomeView
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
HomeView.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: HomeView.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\User\Home\HomeController::HomeView
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
HomeView.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: HomeView.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\User\Home\HomeController::HomeView
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
    const HomeViewForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: HomeView.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\User\Home\HomeController::HomeView
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
        HomeViewForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: HomeView.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\User\Home\HomeController::HomeView
 * @see app/Http/Controllers/User/Home/HomeController.php:11
 * @route '/'
 */
        HomeViewForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: HomeView.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    HomeView.form = HomeViewForm
const HomeController = { HomeView }

export default HomeController