import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressIndicator = ({ currentStep, steps, onStepClick }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Scan Setup Progress</h3>
      <div className="space-y-4">
        {steps?.map((step, index) => {
          const isActive = currentStep === index;
          const isCompleted = currentStep > index;
          const isClickable = currentStep >= index;
          
          return (
            <div
              key={step?.id}
              className={`flex items-center space-x-4 p-3 rounded-lg transition-smooth cursor-pointer ${
                isActive 
                  ? 'bg-primary/10 border border-primary/20' 
                  : isCompleted 
                    ? 'bg-success/5 hover:bg-success/10' :'hover:bg-muted'
              } ${!isClickable ? 'cursor-not-allowed opacity-50' : ''}`}
              onClick={() => isClickable && onStepClick(index)}
            >
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-smooth ${
                isCompleted 
                  ? 'bg-success border-success text-success-foreground' 
                  : isActive 
                    ? 'bg-primary border-primary text-primary-foreground' 
                    : 'border-border text-muted-foreground'
              }`}>
                {isCompleted ? (
                  <Icon name="Check" size={16} />
                ) : (
                  <span className="text-sm font-medium">{index + 1}</span>
                )}
              </div>
              <div className="flex-1">
                <div className={`text-sm font-medium ${
                  isActive ? 'text-primary' : isCompleted ? 'text-success' : 'text-foreground'
                }`}>
                  {step?.title}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {step?.description}
                </div>
              </div>
              {isActive && (
                <Icon name="ChevronRight" size={16} className="text-primary" />
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium text-foreground">
            {Math.round(((currentStep + 1) / steps?.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2 mt-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps?.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;