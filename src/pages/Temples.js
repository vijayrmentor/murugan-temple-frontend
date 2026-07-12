import React, {
    useEffect,
    useState
} from "react";


import {
    Table,
    Button,
    Card,
    Image
} from "react-bootstrap";


import {
    useNavigate
} from "react-router-dom";

import {
    getTempleList
} from "../../../services/templeService";


function Temples() {


    const [temples, setTemples] =
        useState([]);


    const navigate =
        useNavigate();




    useEffect(() => {

        loadTemples();

    }, []);





    const loadTemples = async () => {

        try {


            const response =
                await getTempleList();


            setTemples(

                response.data.data ||

                response.data

            );


        }
        catch(error) {

            console.log(error);

        }

    };





    return (

        <Card className="shadow">


            <Card.Header className="bg-primary text-white">

                <h4 className="mb-0">

                    Temple Details

                </h4>

            </Card.Header>




            <Card.Body>


                <Table

                    bordered

                    hover

                    responsive

                >


                    <thead>


                        <tr>

                            <th>
                                Image
                            </th>


                            <th>
                                District
                            </th>


                            <th>
                                Place
                            </th>


                            <th>
                                Temple Name
                            </th>


                            <th>
                                Tamil Name
                            </th>


                            <th>
                                Action
                            </th>


                        </tr>


                    </thead>





                    <tbody>


                    {

                        temples.map(

                            (temple) => (


                                <tr

                                    key={
                                        temple.temple_id
                                    }

                                >



                                    {/* Image */}

                                    <td>


                                        {

                                            temple.temple_image

                                            ?

                                            <Image

                                                src={
                                                    `http://localhost:5000/uploads/${temple.temple_image}`
                                                }

                                                width="80"

                                                height="80"

                                                thumbnail

                                            />

                                            :

                                            "No Image"

                                        }


                                    </td>






                                    {/* District */}

                                    <td>


                                        {

                                            temple.district?.district_name

                                            ||

                                            temple.district_name

                                        }


                                    </td>






                                    {/* Place */}

                                    <td>


                                        {

                                            temple.place?.place_name

                                            ||

                                            temple.place_name

                                        }


                                    </td>






                                    {/* Temple Name */}

                                    <td>


                                        {
                                            temple.temple_name
                                        }


                                    </td>






                                    {/* Tamil Name */}

                                    <td>


                                        {
                                            temple.temple_name_ta
                                        }


                                    </td>







                                    {/* Action */}

                                    <td>



                                        <Button

                                            variant="info"

                                            size="sm"

                                            className="me-2"

                                            onClick={() =>

                                                navigate(
                                                    `/temple/view/${temple.temple_id}`
                                                )

                                            }

                                        >

                                            View

                                        </Button>







                                        {

                                            temple.youtube_url

                                            &&


                                            <Button

                                                variant="danger"

                                                size="sm"

                                                onClick={() =>

                                                    window.open(

                                                        temple.youtube_url,

                                                        "_blank"

                                                    )

                                                }

                                            >

                                                YouTube

                                            </Button>


                                        }



                                    </td>




                                </tr>


                            )


                        )

                    }


                    </tbody>



                </Table>



            </Card.Body>



        </Card>

    );


}



export default Temples;