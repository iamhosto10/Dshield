import * as React from 'react'
import { describe, test } from 'node:test'
import * as assert from 'node:assert/strict'
import { renderToStaticMarkup } from 'react-dom/server'
import { UsersRound } from 'lucide-react'
import { EmptyState } from '../components/ui/api-states'

describe('EmptyState', () => {
  test('renders an icon, explanatory copy, and CTA links', () => {
    const html = renderToStaticMarkup(
      React.createElement(EmptyState, {
        icon: React.createElement(UsersRound, { 'aria-hidden': 'true' }),
        title: 'No members yet',
        message:
          'This community does not have any members yet. Share the onboarding link or review the community settings to get the first members connected.',
        actions: React.createElement(
          React.Fragment,
          null,
          React.createElement(
            'a',
            { href: '/admin/settings' },
            'Review community settings',
          ),
          React.createElement(
            'a',
            { href: '/dashboard' },
            'Open member dashboard',
          ),
        ),
      }),
    )

    assert.match(html, /No members yet/)
    assert.match(html, /Share the onboarding link/)
    assert.match(html, /Review community settings/)
    assert.match(html, /href="\/admin\/settings"/)
    assert.match(html, /Open member dashboard/)
    assert.match(html, /href="\/dashboard"/)
  })
})
