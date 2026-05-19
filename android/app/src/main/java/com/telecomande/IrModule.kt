package com.telecomande

import android.content.Context
import android.hardware.ConsumerIrManager
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.ReadableArray
import com.facebook.react.bridge.WritableArray
import com.facebook.react.bridge.WritableNativeArray
import com.facebook.react.bridge.WritableNativeMap

// Module natif Android pour le blaster IR (émetteur infrarouge)
class IrModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    private val irManager: ConsumerIrManager? by lazy {
        reactContext.getSystemService(Context.CONSUMER_IR_SERVICE) as? ConsumerIrManager
    }

    override fun getName(): String = "IrModule"

    // Vérifie si l'appareil dispose d'un émetteur IR
    @ReactMethod
    fun hasIrEmitter(promise: Promise) {
        try {
            val available = irManager?.hasIrEmitter() ?: false
            promise.resolve(available)
        } catch (e: Exception) {
            promise.resolve(false)
        }
    }

    // Émet un signal IR avec la fréquence et le motif donnés
    @ReactMethod
    fun transmit(frequency: Int, pattern: ReadableArray, promise: Promise) {
        try {
            val manager = irManager
            if (manager == null || !manager.hasIrEmitter()) {
                promise.reject("NO_IR", "Aucun émetteur IR disponible sur cet appareil")
                return
            }
            val patternArray = IntArray(pattern.size()) { i -> pattern.getInt(i) }
            manager.transmit(frequency, patternArray)
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("TRANSMIT_ERROR", "Erreur lors de l'émission IR: ${e.message}", e)
        }
    }

    // Retourne les plages de fréquences porteuses supportées
    @ReactMethod
    fun getCarrierFrequencies(promise: Promise) {
        try {
            val manager = irManager
            if (manager == null) {
                promise.resolve(WritableNativeArray())
                return
            }
            val specs = manager.carrierFrequencies
            val result: WritableArray = WritableNativeArray()
            specs?.forEach { spec ->
                val map = WritableNativeMap()
                map.putInt("minFrequency", spec.minFrequency)
                map.putInt("maxFrequency", spec.maxFrequency)
                result.pushMap(map)
            }
            promise.resolve(result)
        } catch (e: Exception) {
            promise.resolve(WritableNativeArray())
        }
    }
}
