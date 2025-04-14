import { useEffect } from 'react';
import HomePageBlog from './HomePageBlog';
import HomePageNavigator from './HomePageNavigator';
import { useAppDispatch } from '../../redux/hooks';
import { resetState } from '../../redux/slices/dataSlice';

function HomePage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(resetState())
  }, [])

  return (
    <>
      <HomePageNavigator />
      <HomePageBlog />
    </>
  );
}

export default HomePage;
