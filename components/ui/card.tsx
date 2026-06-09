import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Card — Part 1 §1.7. Default: 1px solid --border, no shadow, 8px radius,
 * --surface background. Set `interactive` for the hover treatment
 * (border-strong + subtle shadow, scale ≤1.01).
 */
const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    interactive?: boolean;
    featured?: boolean;
  }
>(({ className, interactive = false, featured = false, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border border-border bg-surface text-ink-2",
      interactive &&
        "cursor-pointer transition-[border-color,box-shadow,transform] duration-fast ease-ease hover:border-border-strong hover:shadow-card hover:scale-[1.01]",
      className,
    )}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex flex-col gap-1 border-b border-border-subtle px-6 py-5",
      className,
    )}
    {...props}
  />
));
CardHeader.displayName = "Card.Header";

const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-lg font-semibold text-ink", className)}
    {...props}
  />
));
CardTitle.displayName = "Card.Title";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm text-muted", className)} {...props} />
));
CardDescription.displayName = "Card.Description";

const CardBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("px-6 py-5", className)} {...props} />
));
CardBody.displayName = "Card.Body";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center gap-3 border-t border-border-subtle px-6 py-4",
      className,
    )}
    {...props}
  />
));
CardFooter.displayName = "Card.Footer";

type CardComponent = typeof Card & {
  Header: typeof CardHeader;
  Title: typeof CardTitle;
  Description: typeof CardDescription;
  Body: typeof CardBody;
  Footer: typeof CardFooter;
};

const CardNamespaced = Card as CardComponent;
CardNamespaced.Header = CardHeader;
CardNamespaced.Title = CardTitle;
CardNamespaced.Description = CardDescription;
CardNamespaced.Body = CardBody;
CardNamespaced.Footer = CardFooter;

export {
  CardNamespaced as Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardBody,
  CardFooter,
};
