#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <EEPROM.h>

#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
#define OLED_RESET -1
#define SCREEN_ADDRESS 0x3C

Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET);
uint8_t* oledBuffer;

void setup() {
  Serial.begin(500000);
  Serial.setTimeout(30);

  if (!display.begin(SSD1306_SWITCHCAPVCC, SCREEN_ADDRESS)) {
    for (;;);
  }

  Wire.setClock(400000);
  oledBuffer = display.getBuffer();

  if (EEPROM.read(0) == 0x42) {
    for (int i = 0; i < 1024; i++) {
      oledBuffer[i] = EEPROM.read(i + 1);
    }
    display.display();
  } else {
    display.clearDisplay();
    display.display();
  }
}

void loop() {
  if (Serial.available() > 0) {
    if (Serial.read() == 0xAA) {
      unsigned long t0 = millis();
      while (Serial.available() == 0 && (millis() - t0 < 10));
      if (Serial.available() == 0) return;

      uint8_t cmd = Serial.read();
      if (cmd == 0x55 || cmd == 0x77) {
        size_t bytesRead = Serial.readBytes((char*)oledBuffer, 1024);
        if (bytesRead == 1024) {
          display.display();
          if (cmd == 0x77) {
            EEPROM.update(0, 0x42);
            for (int i = 0; i < 1024; i++) {
              EEPROM.update(i + 1, oledBuffer[i]);
            }
          }
        }
      }
    }
  }
}
