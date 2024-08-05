import Footer from '../../Components/Footer/Footer';
import HomePageBlog from './HomePageBlog';
import HomePageNavigator from './HomePageNavigator';

function HomePage() {
  return (
    <>
      <HomePageNavigator />
      <HomePageBlog />
      <Footer />
    </>
  );
}

export default HomePage;
