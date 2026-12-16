import { RadioGroup } from '@shared/components/RadioGroup';

import { PRODUCT_COLORS } from './constants';

import s from './ColorSelector.module.scss';

interface ColorSelectorProps {
  colors: string[];
  selectedColor: string;
  onColorChange: (color: string) => void;
}

export const ColorSelector = ({
  colors,
  selectedColor,
  onColorChange,
}: ColorSelectorProps) => (
  <RadioGroup
    legend="Available colors"
    options={colors}
    value={selectedColor}
    onChange={onColorChange}
    variant="swatch"
    renderOption={color => {
      const colorKey = color.toLowerCase().replace(/[\s-]/g, '');

      return (
        <span
          className={s.color}
          style={{
            backgroundColor: PRODUCT_COLORS[colorKey] ?? 'transparent',
          }}
          aria-hidden="true"
        />
      );
    }}
  />
);
