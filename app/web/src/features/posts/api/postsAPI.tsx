import { callPrivateAPI } from "../../../shared/services/call-api";

export function getPostsAPI(){
    try{
        const results = callPrivateAPI({
            url: '/api/posts',
            method: 'POST',
            body: { page: 1, pageSize: 10 }
        });
        return results;
    } catch (error) {
        console.error('Get posts error:', error);
        throw error;
    }
}

export function createPostAPI(title: string, description: string){
    try{
        const results = callPrivateAPI({
            url: '/api/create-post',
            method: 'POST',
            body: { title, description }
        });
        return results;
    } catch (error) {
        console.error('Create post error:', error);
        throw error;
    }
}

export function updatePostAPI(id: number, title: string, description: string, status: string){
    try{
        const results = callPrivateAPI({
            url: '/api/update-post',
            method: 'POST',
            body: { id, title, description, status }
        });
        return results;
    } catch (error) {
        console.error('Update post error:', error);
        throw error;
    }
}

export function deletePostAPI(id: number){
    try{
        const results = callPrivateAPI({
            url: '/api/delete-post',
            method: 'POST',
            body: { id }
        });
        return results;
    } catch (error) {
        console.error('Delete post error:', error);
        throw error;
    }
}