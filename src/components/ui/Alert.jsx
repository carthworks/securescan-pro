import { cn } from '../../utils/cn';

const Alert = ({ className, variant = 'default', ...props }) => {
  const alertVariants = {
    default: 'border-gray-200 text-gray-900',
    destructive: 'border-red-200 text-red-900 bg-red-50',
    success: 'border-green-200 text-green-900 bg-green-50',
  };

  return (
    <div
      className={cn(
        'relative w-full rounded-lg border p-4',
        alertVariants?.[variant],
        className
      )}
      {...props}
    />
  );
};

const AlertDescription = ({ className, ...props }) => (
  <div
    className={cn('text-sm [&_p]:leading-relaxed', className)}
    {...props}
  />
);

export { Alert, AlertDescription };