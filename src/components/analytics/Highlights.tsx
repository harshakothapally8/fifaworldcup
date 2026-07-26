import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";

function Highlights() {

  const stats = [
    {
      title: "Matches",
      value: 64,
      icon: "⚽",
    },
    {
      title: "Goals",
      value: 172,
      icon: "🥅",
    },
    {
      title: "Teams",
      value: 32,
      icon: "🌍",
    },
    {
      title: "Players",
      value: 831,
      icon: "👤",
    },
  ];


  return (
    <section className="bg-[#09131f] py-24">

      <Container>


        <SectionTitle
          title="Tournament Highlights"
          subtitle="Quick insights from the FIFA World Cup 2022."
        />



        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-6
        ">


          {stats.map((item) => (

            <div
              key={item.title}
              className="
                group
                rounded-3xl
                bg-white/5
                border
                border-white/10
                p-8
                h-[210px]
                flex
                flex-col
                justify-center
                items-center
                text-center
                hover:border-yellow-400
                hover:bg-white/10
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >

              <div className="
                text-5xl
                mb-5
                group-hover:scale-110
                transition
              ">
                {item.icon}
              </div>


              <h3 className="
                text-5xl
                font-black
                text-yellow-400
              ">
                {item.value}
              </h3>


              <p className="
                text-gray-400
                text-lg
                mt-3
              ">
                {item.title}
              </p>


            </div>

          ))}


        </div>


      </Container>

    </section>
  );
}

export default Highlights;"<p- '"