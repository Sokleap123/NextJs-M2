import { NextRequest, NextResponse } from "next/server";


export async function POST (request:NextRequest){

    try{
     const registerData = await request.json();
     console.log(`Register Data: `,registerData);

     // logic of register tof sever
     const response = await fetch(
        // this we use in Server
        `${process.env.ISHOP_BASE_URL}/users/user-signup?emailVerified=true`, // if emailVerified=fale it mean you not verify email yet
        {
            method: 'POST',
            headers: {
                'Content-Type': "application/json",
            },
            body: JSON.stringify(registerData), //Body catch up Object data
                                                // To conward from object to json we use "JSON.stringify"   
        },
     );
     const responseData = await response.json();
     return NextResponse.json(responseData);
    }catch(error){
        console.log(error);
    }

}