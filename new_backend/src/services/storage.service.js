const ImageKit=require('@imagekit/nodejs');


const imageKit=new ImageKit({
    privateKey: "private_5vmfXy+IAf/NzxsyxNKUNsnhRJY=",
})

async function uploadFile(buffer){
    const result=await imageKit.client.upload({
        file:buffer,
        fileName:"image.jpg"
    })
    return result;
}



module.exports=uploadFile;