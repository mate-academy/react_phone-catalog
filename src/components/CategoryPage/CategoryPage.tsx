import React from 'react';
import { useParams } from 'react-router-dom';
import { isCategory } from '../../utils/categories';
import { capitalize } from '../../utils/capitalize';

export const CategoryPage: React.FC = () => {
  const { category } = useParams();

  if (!isCategory(category)) {
    return <h1>Page not found</h1>;
  }

  return <h1>{capitalize(category)}</h1>;
};
