import assert from "node:assert/strict";
import test from "node:test";
import { getAvailableBookingSlots, getBookingWindow, isBookableSlot } from "../lib/booking.ts";
import { isValidWhatsAppNumber, makeWhatsAppLink } from "../lib/whatsapp.ts";

const beforeOpening = new Date("2026-11-24T11:59:59Z");

test("usa o dia de São Paulo quando UTC já virou", () => {
  assert.deepEqual(getBookingWindow(new Date("2026-11-25T02:30:00Z")), {
    today: "2026-11-24", maxDate: "2027-01-23", time: "23:30",
  });
  assert.equal(getBookingWindow(new Date("2026-11-25T03:00:00Z")).today, "2026-11-25");
});

test("aceita um horário futuro no dia atual", () => {
  assert.equal(isBookableSlot("2026-11-24", "09:00", beforeOpening), true);
});

test("expira o horário no minuto de início e revalida na hora do envio", () => {
  for (const now of ["2026-11-24T12:00:00Z", "2026-11-24T12:01:00Z"]) {
    assert.equal(isBookableSlot("2026-11-24", "09:00", new Date(now)), false);
  }
  assert.equal(isBookableSlot("2026-11-24", "09:45", new Date("2026-11-24T12:01:00Z")), true);
});

test("mostra todos os horários ao escolher uma sexta-feira futura", () => {
  const now = new Date("2026-11-26T19:12:00Z");
  assert.deepEqual(getAvailableBookingSlots("2026-11-27", now), [
    "09:00", "09:45", "10:30", "11:15", "13:30",
    "14:15", "15:00", "15:45", "16:30", "17:15",
  ]);
});

test("rejeita domingos, datas passadas e datas fora da janela", () => {
  for (const date of ["2026-11-22", "2026-11-23", "2026-11-29", "2027-01-25"]) {
    assert.deepEqual(getAvailableBookingSlots(date, beforeOpening), []);
  }
  assert.equal(isBookableSlot("2027-01-23", "17:15", beforeOpening), true);
});

test("rejeita datas inexistentes, formato não ISO e horários fora da lista", () => {
  const now = new Date("2027-02-01T12:00:00Z");
  for (const date of ["2027-02-29", "2027-02-31", "2027-13-01", "2027-2-02", ""]) {
    assert.deepEqual(getAvailableBookingSlots(date, now), []);
  }
  assert.equal(isBookableSlot("2027-02-02", "09:10", now), false);
});

test("valida WhatsApp brasileiro e rejeita configurações ausentes ou malformadas", () => {
  for (const value of [undefined, "", "+5541999990000", "5541 999990000", "1541999990000", "5501999990000", "55411"]) {
    assert.equal(isValidWhatsAppNumber(value), false);
    assert.equal(makeWhatsAppLink(value, "Teste"), null);
  }
  for (const value of ["5541999990000", "554133330000"]) {
    assert.equal(isValidWhatsAppNumber(value), true);
  }
});

test("preserva caracteres da mensagem no link", () => {
  const message = "João & Ana\nCorte + barba";
  const url = new URL(makeWhatsAppLink("5541999990000", message));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/5541999990000");
  assert.equal(url.searchParams.get("text"), message);
});