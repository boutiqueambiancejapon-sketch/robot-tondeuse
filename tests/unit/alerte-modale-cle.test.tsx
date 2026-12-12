/**
 * Fenêtres d'alerte prix (12/12/2026) : le bouton booléen des fiches du gabarit C (React l'écrit data-ouvre-alerte="true")
 * ouvre la fenêtre principale ; sur Quel Robot Tondeuse, chaque bouton à clé n'ouvre que la fenêtre de son robot.
 */
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { AlerteModale } from '@/components/gc/AlerteModale'

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
})
afterEach(cleanup)

const ouvertes = () => [...document.querySelectorAll('dialog[open]')].map((d) => d.id)

describe('fenêtre d’alerte prix', () => {
  it('gabarit C : le bouton sans clé (data-ouvre-alerte booléen) ouvre la fenêtre principale', () => {
    const { getByText } = render(
      <>
        <button type="button" data-ouvre-alerte>
          Alerte
        </button>
        <AlerteModale titre="Alerte prix">x</AlerteModale>
      </>,
    )
    expect(getByText('Alerte').getAttribute('data-ouvre-alerte')).toBe('true')
    fireEvent.click(getByText('Alerte'))
    expect(ouvertes()).toEqual(['alerte-prix'])
  })

  it('Quel Robot Tondeuse : chaque bouton à clé ouvre seulement sa fenêtre', () => {
    const { getByText } = render(
      <>
        <button type="button" data-ouvre-alerte="a">
          A
        </button>
        <button type="button" data-ouvre-alerte="b">
          B
        </button>
        <AlerteModale titre="Alerte prix" cle="a">
          a
        </AlerteModale>
        <AlerteModale titre="Alerte prix" cle="b" principale={false}>
          b
        </AlerteModale>
      </>,
    )
    fireEvent.click(getByText('B'))
    expect(ouvertes()).toEqual(['alerte-prix-b'])
    document.querySelector<HTMLDialogElement>('#alerte-prix-b')?.close()
    fireEvent.click(getByText('A'))
    expect(ouvertes()).toEqual(['alerte-prix'])
  })
})
