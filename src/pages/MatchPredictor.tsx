import { predictions } from "../data/matchPrediction";
import Container from "../components/common/Container";


function Progress({
  value,
}: {
  value: number;
}) {

  return (
    <div className="w-full h-3 bg-[#162334] rounded-full overflow-hidden">

      <div
        className="bg-yellow-400 h-full rounded-full transition-all duration-1000"
        style={{
          width: `${value}%`,
        }}
      />

    </div>
  );
}




function MatchPredictor() {


  return (

    <div className="min-h-screen bg-[#08111c] pt-32 pb-20">


      <Container>


        <div className="text-center mb-14">


          <h1 className="
            text-5xl
            md:text-6xl
            text-white
            font-black
          ">
            AI Match Predictor
          </h1>


          <p className="
            text-gray-400
            mt-4
            text-lg
          ">
            AI-powered match predictions and probability analysis.
          </p>


        </div>





        <div className="
          grid
          lg:grid-cols-2
          gap-8
        ">


          {predictions.map((match) => (


            <div
              key={match.id}
              className="
                bg-white/5
                border
                border-white/10
                rounded-3xl
                p-8
                backdrop-blur-xl
                hover:border-yellow-400
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >




              <h2 className="
                text-white
                text-3xl
                font-black
                text-center
              ">


                {match.home}


                <span className="
                  text-yellow-400
                  mx-4
                ">
                  VS
                </span>


                {match.away}


              </h2>





              <div className="space-y-8 mt-10">


                <div>

                  <div className="
                    flex
                    justify-between
                    text-white
                    mb-3
                  ">

                    <span>
                      {match.home}
                    </span>

                    <span className="text-yellow-400 font-bold">
                      {match.homeChance}%
                    </span>

                  </div>


                  <Progress
                    value={match.homeChance}
                  />

                </div>





                <div>

                  <div className="
                    flex
                    justify-between
                    text-white
                    mb-3
                  ">

                    <span>
                      {match.away}
                    </span>

                    <span className="text-yellow-400 font-bold">
                      {match.awayChance}%
                    </span>

                  </div>


                  <Progress
                    value={match.awayChance}
                  />


                </div>






                <div className="
                  bg-[#101d2d]
                  rounded-3xl
                  p-6
                  text-center
                ">

                  <p className="text-gray-400">
                    Predicted Score
                  </p>


                  <h2 className="
                    text-6xl
                    text-yellow-400
                    font-black
                    mt-3
                  ">
                    {match.score}
                  </h2>


                </div>







                <div className="
                  grid
                  grid-cols-1
                  sm:grid-cols-2
                  gap-5
                ">



                  <div className="
                    bg-[#101d2d]
                    rounded-2xl
                    p-5
                  ">

                    <p className="text-gray-400">
                      Key Player
                    </p>


                    <h2 className="
                      text-white
                      text-xl
                      font-black
                      mt-2
                    ">
                      {match.keyPlayer}
                    </h2>


                  </div>





                  <div className="
                    bg-[#101d2d]
                    rounded-2xl
                    p-5
                  ">


                    <p className="text-gray-400">
                      AI Confidence
                    </p>


                    <h2 className="
                      text-yellow-400
                      text-4xl
                      font-black
                      mt-2
                    ">
                      {match.confidence}%
                    </h2>


                  </div>


                </div>




              </div>



            </div>


          ))}



        </div>



      </Container>


    </div>

  );
}


export default MatchPredictor;