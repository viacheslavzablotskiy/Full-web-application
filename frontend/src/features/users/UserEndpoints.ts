import { ApiSlice } from "../../app/apiSlice";




export const userApi = ApiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getProfileImage: builder.mutation<{path: string}, File>({
            query: image => {
                const formData = new FormData()
                formData.append('image', image)
                return {
                    url: 'loadImageUser',
                    method: 'POST',
                    body: formData
                }
            }
        })
    })
})


export const {useGetProfileImageMutation} = userApi