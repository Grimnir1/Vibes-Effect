import { useState, useEffect, useRef } from 'react';

type CountUpProps = {
    value: string;
    duration?: number;
};

/**
 * CountUp component for animated number counting
 * 
 * @param {string} value - The target value to count up to (e.g., "$220M+", "100%", "126.9M")
 * @param {number} duration - Animation duration in milliseconds (default: 2000)
 * 
 * @example
 * <CountUp value="$220M+" duration={2000} />
 * <CountUp value="100%" />
 * <CountUp value="126.9M" duration={3000} />
 */

function CountUp({ value, duration = 2000 }: CountUpProps) {
    const [displayCount, setDisplayCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const elementRef = useRef<HTMLSpanElement | null>(null);
    const animationFrameRef = useRef<number | null>(null);

    // Parse the value to extract numeric part and formatting
    const parseValue = (val: string) => {
        const hasCurrency = val.includes('$');
        const hasPercent = val.includes('%');
        const hasPlus = val.includes('+');

        // Extract numeric value (handles decimals)
        const numericStr = val.replace(/[^0-9.]/g, '');
        const numericValue = parseFloat(numericStr) || 0;

        // Determine suffix (M, B, K, etc.)
        const suffixMatch = val.match(/[MBK]/);
        const suffix = suffixMatch ? suffixMatch[0] : '';

        // Check if original value had decimals
        const hasDecimals = numericValue % 1 !== 0;

        return {
            targetValue: numericValue,
            prefix: hasCurrency ? '$' : '',
            suffix: suffix + (hasPercent ? '%' : '') + (hasPlus ? '+' : ''),
            hasDecimals,
        };
    };

    const { targetValue, prefix, suffix, hasDecimals } = parseValue(value);

    useEffect(() => {
        const element = elementRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !hasAnimated) {
                        setHasAnimated(true);

                        const startTime = performance.now();
                        const animate = (currentTime: number) => {
                            const elapsed = currentTime - startTime;
                            const progress = Math.min(elapsed / duration, 1);

                            // Easing function for smooth animation (easeOutQuart)
                            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                            const currentCount = targetValue * easeOutQuart;

                            setDisplayCount(currentCount);

                            if (progress < 1) {
                                animationFrameRef.current = requestAnimationFrame(animate);
                            } else {
                                setDisplayCount(targetValue);
                            }
                        };

                        animationFrameRef.current = requestAnimationFrame(animate);
                    }
                });
            },
            { threshold: 0.5 } // Trigger when 50% of element is visible (more reliable)
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
            if (animationFrameRef.current !== null) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [targetValue, duration, hasAnimated]);

    // Format the count with proper decimals and formatting
    const formatCount = () => {
        const formattedValue = hasDecimals
            ? displayCount.toFixed(1)
            : Math.round(displayCount).toString();

        return `${prefix}${formattedValue}${suffix}`;
    };

    return (
        <span ref={elementRef}>
            {formatCount()}
        </span>
    );
}

export default CountUp;
