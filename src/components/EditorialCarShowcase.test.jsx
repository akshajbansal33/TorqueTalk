import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import EditorialCarShowcase from './EditorialCarShowcase';

describe('EditorialCarShowcase', () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    }));

    HTMLMediaElement.prototype.play = vi.fn().mockResolvedValue(undefined);
    HTMLMediaElement.prototype.pause = vi.fn();
  });

  it('renders two large visual sections with all four luxury car showcases', () => {
    const { container } = render(
      <MemoryRouter>
        <EditorialCarShowcase />
      </MemoryRouter>
    );

    const sections = container.querySelectorAll('.editorial-showcase-section');
    expect(sections).toHaveLength(2);

    expect(screen.getByRole('link', { name: /explore porsche 911/i })).toHaveAttribute(
      'href',
      '/car/15'
    );
    expect(screen.getByRole('link', { name: /explore lamborghini temerario/i })).toHaveAttribute(
      'href',
      '/car/26'
    );
    expect(screen.getByRole('link', { name: /explore aston martin db12/i })).toHaveAttribute(
      'href',
      '/car/29'
    );
    expect(screen.getByRole('link', { name: /explore aston martin valhalla/i })).toHaveAttribute(
      'href',
      '/car/34'
    );
  });

  it('plays only the hovered car video and pauses/resets on mouse leave', () => {
    const { container } = render(
      <MemoryRouter>
        <EditorialCarShowcase />
      </MemoryRouter>
    );

    const videos = container.querySelectorAll('video');
    expect(videos).toHaveLength(4);
    expect(videos[0]).toHaveAttribute('src', '/video/Porche 911.mp4');
    expect(videos[1]).toHaveAttribute('src', '/video/Lamborghini Temerario (2).mp4');
    expect(videos[2]).toHaveAttribute('src', '/video/Aston Martin DB12.mp4');
    expect(videos[3]).toHaveAttribute('src', '/video/spider-teaser-desktop.mp4');

    const porscheCard = screen.getByRole('link', { name: /explore porsche 911/i });
    fireEvent.mouseEnter(porscheCard);

    expect(porscheCard).toHaveClass('is-playing');
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);

    fireEvent.mouseLeave(porscheCard);
    expect(porscheCard).not.toHaveClass('is-playing');
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(1);
    expect(videos[0].currentTime).toBe(0);
  });
});
