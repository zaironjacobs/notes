import { ReadonlyURLSearchParams } from 'next/navigation'

/**
 * Remove query param from URL.
 */
export function removeQueryParamFromUrl({
    queryParam,
    searchParams,
    pathname,
}: {
    queryParam: string
    searchParams: ReadonlyURLSearchParams
    pathname: string
}) {
    const params = new URLSearchParams(searchParams.toString())
    params.delete(queryParam)
    const queryString = params.toString()
    return queryString ? `${pathname}?${queryString}` : pathname
}
