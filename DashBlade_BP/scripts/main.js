import { world } from "@minecraft/server";

world.afterEvents.itemUse.subscribe((event) => {
    const { itemStack, source } = event;
    if (!itemStack || itemStack.typeId !== "custom:dash_blade") return;

    // Get the direction the player is looking
    const viewDir = source.getViewDirection();

    // Launch the player forward and slightly upward
    source.applyKnockback(viewDir.x, viewDir.z, 2.2, 0.35);

    // Play a whoosh sound and spawn a wind particle
    source.playSound("mob.enderdragon.flap", { volume: 0.7, pitch: 1.6 });
    try {
        source.dimension.spawnParticle("minecraft:wind_explosion_emitter", source.location);
    } catch (e) {
        // Fallback if particle isn't available in older sub-versions
        source.dimension.spawnParticle("minecraft:large_explosion", source.location);
    }

    // Apply brief Slow Falling so you don't take heavy fall damage after dashing
    source.addEffect("slow_falling", 40, { amplifier: 0, showParticles: false });
});
