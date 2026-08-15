function About() {

    return (
        <main className="page">

            <section className="page-header">

                <span className="page-label">
                    ABOUT US
                </span>

                <h1>
                    More Than Just a Restaurant
                </h1>

                <p>
                    Royal Table brings together great food,
                    welcoming service, and a comfortable
                    dining experience.
                </p>

            </section>


            <div className="about-content">

                <div className="about-card">

                    <span className="card-number">
                        01
                    </span>

                    <h2>
                        Our Story
                    </h2>

                    <p>
                        Royal Table was created with a simple idea:
                        make every meal feel special. From carefully
                        selected ingredients to thoughtful service,
                        we focus on creating an experience our guests
                        will remember.
                    </p>

                </div>


                <div className="about-card">

                    <span className="card-number">
                        02
                    </span>

                    <h2>
                        Our Promise
                    </h2>

                    <p>
                        We believe good food starts with quality
                        ingredients and ends with happy guests.
                        Every dish is prepared with care and attention.
                    </p>

                </div>

            </div>

        </main>
    );
}

export default About;