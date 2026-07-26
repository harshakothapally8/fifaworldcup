function TournamentBracket() {


  const rounds = [
    {
      title: "Quarter Finals",
      games: [
        ["Argentina 🇦🇷", "Netherlands 🇳🇱", "2 - 2"],
        ["Croatia 🇭🇷", "Brazil 🇧🇷", "1 - 1"],
        ["France 🇫🇷", "England 🏴", "2 - 1"],
        ["Morocco 🇲🇦", "Portugal 🇵🇹", "1 - 0"],
      ],
    },

    {
      title: "Semi Finals",
      games: [
        ["Argentina 🇦🇷", "Croatia 🇭🇷", "3 - 0"],
        ["France 🇫🇷", "Morocco 🇲🇦", "2 - 0"],
      ],
    },

    {
      title: "Final",
      games: [
        ["Argentina 🇦🇷", "France 🇫🇷", "3 - 3"],
      ],
    },
  ];




  return (

    <div className="
      bg-white/5
      border
      border-white/10
      rounded-3xl
      p-8
      overflow-x-auto
    ">


      <div className="
        flex
        justify-between
        items-center
        mb-10
      ">


        <h2 className="
          text-3xl
          text-white
          font-black
        ">
          World Cup Knockout Bracket
        </h2>


        <span className="
          bg-yellow-400/10
          border
          border-yellow-400/30
          text-yellow-400
          px-4
          py-2
          rounded-xl
          font-bold
        ">
          Qatar 2022
        </span>


      </div>





      <div className="
        flex
        gap-10
        min-w-[1000px]
      ">


        {rounds.map((round)=>(


          <div
            key={round.title}
            className="
              flex-1
            "
          >


            <h3 className="
              text-yellow-400
              font-black
              text-center
              mb-6
            ">
              {round.title}
            </h3>




            <div className="
              space-y-8
            ">


              {round.games.map((game,index)=>(


                <div
                  key={index}
                  className="
                    bg-[#101d2d]
                    border
                    border-white/10
                    rounded-2xl
                    p-5
                    hover:border-yellow-400
                    transition
                  "
                >


                  <div className="
                    flex
                    justify-between
                    text-white
                    mb-4
                  ">


                    <span className="
                      font-semibold
                    ">
                      {game[0]}
                    </span>


                    <span className="
                      text-yellow-400
                      font-black
                    ">
                      {game[2].split("-")[0]}
                    </span>


                  </div>





                  <div className="
                    flex
                    justify-between
                    text-white
                  ">


                    <span className="
                      font-semibold
                    ">
                      {game[1]}
                    </span>


                    <span className="
                      text-yellow-400
                      font-black
                    ">
                      {game[2].split("-")[1]}
                    </span>


                  </div>




                </div>


              ))}



            </div>


          </div>


        ))}



      </div>


    </div>

  );

}


export default TournamentBracket;