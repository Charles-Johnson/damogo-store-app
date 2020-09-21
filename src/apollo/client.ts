import {ApolloClient, InMemoryCache, createHttpLink} from '@apollo/client'
import {envConfig} from 'src/config/envConfig'

const client = new ApolloClient({
  link: createHttpLink({uri: envConfig.graphQLUrl, useGETForQueries: true}),
  cache: new InMemoryCache()
})
export default client
