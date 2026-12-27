export async function onRequestGet({env}){
    const response = await fetch(
        `${env.VITE_SUPABASE_URL}/rest/v1/orders?select=id&limit=1`,
        {
            headers: {
                apikey: env.SUPABASE_SECRET_KEY,
            }
        }
    );
    if(!response.ok){
        return Response.json({
            success:false,
            message:"Supabase connection failed",
            status:response.status,
            debug: response.statusText
        },{ status : 500 });
    }
    return Response.json({
        success:true,
        message:"Cloudflare is successfully connected to Supabase"
    });
}