import React from "react";

export type ContainerProps = React.HTMLAttributes<HTMLDivElement>;

const BASE_CONTAINER_CLASSES = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className = "", ...restProps }, ref) => {
    const composedClassName = className
      ? `${BASE_CONTAINER_CLASSES} ${className}`
      : BASE_CONTAINER_CLASSES;

    return <div ref={ref} className={composedClassName} {...restProps} />;
  }
);

Container.displayName = "Container";

export default Container;


