import { ApolloClient, InMemoryCache } from '@apollo/client/core'

export default defineNuxtPlugin(() => {
  const client = new ApolloClient({
    uri: useRuntimeConfig().public.graphqlEndpoint,
    cache: new InMemoryCache()
  })

  return {
    provide: {
      apollo: client
    }
  }
})
