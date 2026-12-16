import { RadioGroup } from '@shared/components/RadioGroup';

interface CapacitySelectorProps {
  capacities: string[];
  selectedCapacity: string;
  onCapacityChange: (capacity: string) => void;
}

export const CapacitySelector = ({
  capacities,
  selectedCapacity,
  onCapacityChange,
}: CapacitySelectorProps) => (
  <RadioGroup
    legend="Select capacity"
    options={capacities}
    value={selectedCapacity}
    onChange={onCapacityChange}
    variant="text"
  />
);
