import { Chip } from '@mui/material';
import { yellow, purple, blue, green, pink } from '@mui/material/colors';
import type { Category } from '../types/category';

interface CategoryChipProps {
  category?: Category | null;
}

export const CategoryChip = ({ category }: CategoryChipProps) => {
  const getCategoryChipStyles = () => {
    const baseTextColor = '#ffffff';
    switch (category?.task_category) {
      case 'Arbete':
        return { backgroundColor: green[500], color: baseTextColor };
      case 'Privat':
        return { backgroundColor: blue[500], color: baseTextColor };
      case 'Skola':
        return { backgroundColor: purple[500], color: baseTextColor };
      case 'Shopping':
        return { backgroundColor: pink[500], color: baseTextColor };
      case 'Viktigt':
        return { backgroundColor: yellow[700], color: baseTextColor };
      default:
        return { backgroundColor: '#9e9e9e', color: baseTextColor };
    }
  };

  if (!category) return null;

  return (
    <Chip
      label={category.task_category}
      sx={{ ml: 1, ...getCategoryChipStyles() }}
      data-cy="category-chip"
    />
  );
};
