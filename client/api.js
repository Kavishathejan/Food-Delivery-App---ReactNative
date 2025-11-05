import sanityClient from './sanity'

let sanityQuery = (query, params) => sanityClient.fetch(query, params);

export const getFeaturedRestaurants = () => {
    return sanityQuery(`
     *[_type == 'featured'] {
        ...,
        restaurants[]->{
            ...,
            dishes[]->{
            ...
            },
            type->{
            name
            }
            }
        }

    `

    )
}

export const getCategories = () => {
  return sanityQuery(`
    *[_type == "category"]{
      _id,
      name,
      description,
      image{
        asset->{
          _id,
          url
        }
      }
    }
  `);
};


export const getFeaturedRestaurantsById = id => {
    return sanityQuery(`
    *[_type == 'featured' && _id == $id] {
        ...,
        restaurants[]->{
            ...,
            dishes[]->,
            type->{
                name
            }
            }
        }

    `, {id})
}   