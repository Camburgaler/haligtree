"use client";

import Image from "next/image";
import { useEffect, useState, type JSX } from "react";
import InputRadio from "../util/components/input/InputRadio";
import {
    ATTACK_POWER_TYPE_MODE_ALL,
    ATTACK_POWER_TYPE_MODE_ANY,
    ATTACK_POWER_TYPE_MODE_EXACTLY,
    ATTACK_POWER_TYPE_NAMES,
    CATEGORY_NAMES,
    INFUSION_NAMES,
    INFUSIONS,
} from "../util/constants";
import AttackPowerTypeMap, {
    AttackPowerTypeMapKey,
} from "../util/types/attackPowerTypeMap";
import CategoryMap, { CategoryMapKey } from "../util/types/categoryMap";
import { InfusionData } from "../util/types/infusion";
import InfusionMap, { InfusionMapKey } from "../util/types/infusionMap";
import StatMap, { StatMapKey } from "../util/types/statMap";
import { WeaponResultRow } from "./components/WeaponResultRow";
import { mapResults, mapWeapons, SortByWeapon, WeaponResult } from "./script";

export default function WeaponsPage() {
    // STATES
    const [results, setResults] = useState<WeaponResult[]>([]);
    const [stats, setStats] = useState<StatMap<number>>({
        STR: 10,
        DEX: 10,
        INT: 10,
        FTH: 10,
        ARC: 10,
    });
    const [reinforced, setReinforced] = useState(true);
    const [requireStats, setRequireStats] = useState(true);
    const [buffableOnly, setBuffableOnly] = useState(false);
    const [splitDamage, setSplitDamage] = useState(true);
    const [considerStatusEffects, setConsiderStatusEffects] =
        useState<boolean>(false);
    const [twoHanded, setTwoHanded] = useState(false);
    const [infusions, setInfusions] = useState<InfusionMap<boolean>>({
        standard: true,
        heavy: true,
        keen: true,
        quality: true,
        magic: true,
        fire: true,
        "flame-art": true,
        lightning: true,
        sacred: true,
        poison: true,
        blood: true,
        cold: true,
        occult: true,
        unique: true,
    });
    const [attackPowerTypeMode, setAttackPowerTypeMode] = useState<string>(
        ATTACK_POWER_TYPE_MODE_ANY
    );
    const [attackPowerTypesInclude, setAttackPowerTypesInclude] =
        useState<boolean>(true);
    const [attackPowerTypes, setAttackPowerTypes] = useState<
        AttackPowerTypeMap<boolean>
    >({
        physical: true,
        magic: true,
        fire: true,
        lightning: true,
        holy: true,
        bleed: true,
        poison: true,
        frost: true,
        "scarlet-rot": true,
        madness: true,
        sleep: true,
    });
    const [sortBy, setSortBy] = useState<SortByWeapon>({
        column: "max",
        desc: true,
    });
    const [ignoredWeapons, setIgnoredWeapons] = useState<string[]>([]);
    const [categories, setCategories] = useState<CategoryMap<boolean>>({
        dagger: true,
        "straight-sword": true,
        greatsword: true,
        "colossal-sword": true,
        "thrusting-sword": true,
        "heavy-thrusting-sword": true,
        "curved-sword": true,
        "curved-greatsword": true,
        katana: true,
        twinblade: true,
        hammer: true,
        "great-hammer": true,
        flail: true,
        axe: true,
        greataxe: true,
        spear: true,
        "great-spear": true,
        halberd: true,
        scythe: true,
        whip: true,
        fist: true,
        claw: true,
        "colossal-weapon": true,
        torch: true,
        "thrusting-shield": true,
        "hand-to-hand-art": true,
        "throwing-blade": true,
        "backhand-blade": true,
        "perfume-bottle": true,
        "beast-claw": true,
        "light-greatsword": true,
        "great-katana": true,
        "light-bow": false,
        bow: false,
        greatbow: false,
        crossbow: false,
        ballista: false,
        "small-shield": false,
        "medium-shield": false,
        greatshield: false,
        "glintstone-staff": false,
        "sacred-seal": false,
    });

    // FUNCTIONS
    function updateStats(id: string, value: number) {
        setStats({
            ...stats,
            [id]: value < 1 ? 1 : value > 99 ? 99 : value,
        });
    }

    function updateCategories(id: string, state: boolean): void {
        setCategories({
            ...categories,
            [id]: state,
        });
    }

    function updateInfusions(id: string, state: boolean): void {
        setInfusions({
            ...infusions,
            [id]: state,
        });
    }

    function updateAttackPowerTypes(id: string, state: boolean): void {
        setAttackPowerTypes({
            ...attackPowerTypes,
            [id]: state,
        });
    }

    function ignoreWeapon(weaponName: string): void {
        setIgnoredWeapons([...ignoredWeapons, weaponName]);
    }

    function unignoreWeapon(weaponName: string): void {
        setIgnoredWeapons(
            ignoredWeapons.filter(
                (ignoredName) => ignoredName !== weaponName
            )
        );
    }

    function clearIgnoredWeapons(): void {
        setIgnoredWeapons([]);
    }

    function setAllInfusions(state: boolean): void {
        setInfusions({
            standard: state,
            heavy: state,
            keen: state,
            quality: state,
            magic: state,
            fire: state,
            "flame-art": state,
            lightning: state,
            sacred: state,
            poison: state,
            blood: state,
            cold: state,
            occult: state,
        });
    }

    function setAllAttackPowerTypes(state: boolean): void {
        setAttackPowerTypes({
            physical: state,
            magic: state,
            fire: state,
            lightning: state,
            holy: state,
            bleed: state,
            poison: state,
            frost: state,
            "scarlet-rot": state,
            madness: state,
            sleep: state,
        });
    }

    function setAllCategories(state: boolean): void {
        setCategories({
            dagger: state,
            "straight-sword": state,
            greatsword: state,
            "colossal-sword": state,
            "thrusting-sword": state,
            "heavy-thrusting-sword": state,
            "curved-sword": state,
            "curved-greatsword": state,
            katana: state,
            twinblade: state,
            hammer: state,
            "great-hammer": state,
            flail: state,
            axe: state,
            greataxe: state,
            spear: state,
            "great-spear": state,
            halberd: state,
            scythe: state,
            whip: state,
            fist: state,
            claw: state,
            "colossal-weapon": state,
            torch: state,
            "thrusting-shield": state,
            "hand-to-hand-art": state,
            "throwing-blade": state,
            "backhand-blade": state,
            "perfume-bottle": state,
            "beast-claw": state,
            "light-greatsword": state,
            "great-katana": state,
            "light-bow": state,
            bow: state,
            greatbow: state,
            crossbow: state,
            ballista: state,
            "small-shield": state,
            "medium-shield": state,
            greatshield: state,
            "glintstone-staff": state,
            "sacred-seal": state,
        });
    }

    function setAllWeaponCategories(state: boolean): void {
        setCategories({
            ...categories,
            dagger: state,
            "straight-sword": state,
            greatsword: state,
            "colossal-sword": state,
            "thrusting-sword": state,
            "heavy-thrusting-sword": state,
            "curved-sword": state,
            "curved-greatsword": state,
            katana: state,
            twinblade: state,
            hammer: state,
            "great-hammer": state,
            flail: state,
            axe: state,
            greataxe: state,
            spear: state,
            "great-spear": state,
            halberd: state,
            scythe: state,
            whip: state,
            fist: state,
            claw: state,
            "colossal-weapon": state,
            torch: state,
            "thrusting-shield": state,
            "hand-to-hand-art": state,
            "throwing-blade": state,
            "backhand-blade": state,
            "perfume-bottle": state,
            "beast-claw": state,
            "light-greatsword": state,
            "great-katana": state,
        });
    }

    function resetAll(): void {
        setStats({
            STR: 10,
            DEX: 10,
            INT: 10,
            FTH: 10,
            ARC: 10,
        });
        setReinforced(true);
        setRequireStats(true);
        setBuffableOnly(false);
        setSplitDamage(true);
        setTwoHanded(false);
        setAllInfusions(true);
        setAttackPowerTypeMode(ATTACK_POWER_TYPE_MODE_ANY);
        setAllAttackPowerTypes(true);
        setAttackPowerTypesInclude(true);
        setConsiderStatusEffects(false);
    }

    function createCategoryCheckbox(
        categoryId: CategoryMapKey,
        i: number
    ): JSX.Element {
        return (
            <div key={categoryId}>
                <span>
                    <input
                        type="checkbox"
                        id={categoryId}
                        name="category"
                        className={
                            i < CATEGORY_NAMES[0].length
                                ? "weapon"
                                : i <
                                  CATEGORY_NAMES[0].length +
                                      CATEGORY_NAMES[1].length
                                ? "ranged"
                                : i <
                                  CATEGORY_NAMES[0].length +
                                      CATEGORY_NAMES[1].length +
                                      CATEGORY_NAMES[2].length
                                ? "shield"
                                : "catalyst"
                        }
                        onChange={(event) =>
                            updateCategories(categoryId, event.target.checked)
                        }
                        checked={categories[categoryId]}
                    />
                    <label
                        htmlFor={categoryId}
                        style={{ minWidth: "24px", minHeight: "24px" }}
                    >
                        {i < CATEGORY_NAMES[0].length
                            ? CATEGORY_NAMES[0][i]
                            : i <
                              CATEGORY_NAMES[0].length +
                                  CATEGORY_NAMES[1].length
                            ? CATEGORY_NAMES[1][i - CATEGORY_NAMES[0].length]
                            : i <
                              CATEGORY_NAMES[0].length +
                                  CATEGORY_NAMES[1].length +
                                  CATEGORY_NAMES[2].length
                            ? CATEGORY_NAMES[2][
                                  i -
                                      CATEGORY_NAMES[0].length -
                                      CATEGORY_NAMES[1].length
                              ]
                            : CATEGORY_NAMES[3][
                                  i -
                                      CATEGORY_NAMES[0].length -
                                      CATEGORY_NAMES[1].length -
                                      CATEGORY_NAMES[2].length
                              ]}
                    </label>
                </span>
            </div>
        );
    }

    // Load data from localStorage on component mount
    useEffect(() => {
        const localStats = localStorage.getItem("localStats");
        if (localStats) {
            setStats(JSON.parse(localStats));
        }

        const localReinforced = localStorage.getItem("localReinforced");
        if (localReinforced) {
            setReinforced(JSON.parse(localReinforced));
        }

        const localRequireStats = localStorage.getItem("localRequireStats");
        if (localRequireStats) {
            setRequireStats(JSON.parse(localRequireStats));
        }

        const localBuffableOnly = localStorage.getItem("localBuffableOnly");
        if (localBuffableOnly) {
            setBuffableOnly(JSON.parse(localBuffableOnly));
        }

        const localSplitDamage = localStorage.getItem("localSplitDamage");
        if (localSplitDamage) {
            setSplitDamage(JSON.parse(localSplitDamage));
        }

        const localStatusEffects = localStorage.getItem("localStatusEffects");
        if (localStatusEffects) {
            setConsiderStatusEffects(JSON.parse(localStatusEffects));
        }

        const localTwoHanded = localStorage.getItem("localTwoHanded");
        if (localTwoHanded) {
            setTwoHanded(JSON.parse(localTwoHanded));
        }

        const localInfusions = localStorage.getItem("localInfusions");
        if (localInfusions) {
            setInfusions(JSON.parse(localInfusions));
        }

        const localAttackPowerTypeMode = localStorage.getItem(
            "localAttackPowerTypeMode"
        );
        if (localAttackPowerTypeMode) {
            setAttackPowerTypeMode(JSON.parse(localAttackPowerTypeMode));
        }

        const localAttackPowerTypesInclude = localStorage.getItem(
            "localAttackPowerTypesInclude"
        );
        if (localAttackPowerTypesInclude) {
            setAttackPowerTypesInclude(
                JSON.parse(localAttackPowerTypesInclude)
            );
        }

        const localAttackPowerTypes = localStorage.getItem(
            "localAttackPowerTypes"
        );
        if (localAttackPowerTypes) {
            setAttackPowerTypes(JSON.parse(localAttackPowerTypes));
        }

        const localCategories = localStorage.getItem("localCategories");
        if (localCategories) {
            setCategories(JSON.parse(localCategories));
        }

        const localIgnoredWeapons = localStorage.getItem(
            "localIgnoredWeapons"
        );
        if (localIgnoredWeapons) {
            setIgnoredWeapons(JSON.parse(localIgnoredWeapons));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("localStats", JSON.stringify(stats));
    }, [stats]);

    useEffect(() => {
        localStorage.setItem("localReinforced", JSON.stringify(reinforced));
    }, [reinforced]);

    useEffect(() => {
        localStorage.setItem("localRequireStats", JSON.stringify(requireStats));
    }, [requireStats]);

    useEffect(() => {
        localStorage.setItem("localBuffableOnly", JSON.stringify(buffableOnly));
    }, [buffableOnly]);

    useEffect(() => {
        localStorage.setItem("localSplitDamage", JSON.stringify(splitDamage));
    }, [splitDamage]);

    useEffect(() => {
        localStorage.setItem(
            "localStatusEffects",
            JSON.stringify(considerStatusEffects)
        );
    }, [considerStatusEffects]);

    useEffect(() => {
        localStorage.setItem("localTwoHanded", JSON.stringify(twoHanded));
    }, [twoHanded]);

    useEffect(() => {
        localStorage.setItem("localInfusions", JSON.stringify(infusions));
    }, [infusions]);

    useEffect(() => {
        localStorage.setItem(
            "localAttackPowerTypeMode",
            JSON.stringify(attackPowerTypeMode)
        );
    }, [attackPowerTypeMode]);

    useEffect(() => {
        localStorage.setItem(
            "localAttackPowerTypesInclude",
            JSON.stringify(attackPowerTypesInclude)
        );
    }, [attackPowerTypesInclude]);

    useEffect(() => {
        localStorage.setItem(
            "localAttackPowerTypes",
            JSON.stringify(attackPowerTypes)
        );
    }, [attackPowerTypes]);

    useEffect(() => {
        localStorage.setItem("localCategories", JSON.stringify(categories));
    }, [categories]);

    useEffect(() => {
        localStorage.setItem(
            "localIgnoredWeapons",
            JSON.stringify(ignoredWeapons)
        );
    }, [ignoredWeapons]);

    // EFFECTS
    useEffect(() => {
        let filtered = mapWeapons(
            stats,
            twoHanded,
            requireStats,
            categories,
            { ...infusions, unique: infusions.standard },
            buffableOnly,
            splitDamage,
            attackPowerTypesInclude,
            attackPowerTypeMode,
            attackPowerTypes,
            reinforced,
            considerStatusEffects,
            ignoredWeapons
        );
        filtered.forEach((weapon) => {
            if (weapon.max == 0) {
                filtered = filtered.filter((w) => w != weapon);
            }
        });
        setResults(filtered);
    }, [
        stats,
        reinforced,
        requireStats,
        buffableOnly,
        twoHanded,
        infusions,
        categories,
        sortBy,
        splitDamage,
        attackPowerTypesInclude,
        attackPowerTypeMode,
        attackPowerTypes,
        considerStatusEffects,
        ignoredWeapons,
    ]);

    // RENDER
    return (
        <div>
            <header>
                <h1>Weapon Finder</h1>
            </header>
            <main>
                <div className="app">
                    {/* <!-- parameters --> */}
                    <article style={{ flexBasis: "20%" }}>
                        <div>
                            <b>Parameters</b>
                            <button
                                id="reset-all"
                                onClick={resetAll}
                                style={{ marginBottom: "0px" }}
                            >
                                Reset All
                            </button>
                        </div>
                        <hr />
                        {(Object.keys(stats) as StatMapKey[]).map(
                            (statId: StatMapKey) => (
                                <div key={statId}>
                                    <label htmlFor={statId.toLowerCase()}>
                                        {statId}
                                    </label>
                                    <input
                                        id={statId.toLowerCase()}
                                        type="number"
                                        name="stat"
                                        value={stats[statId]}
                                        min={0}
                                        max={99}
                                        onChange={(event) => {
                                            updateStats(
                                                statId,
                                                +event.target.value
                                            );
                                        }}
                                        style={{
                                            minWidth: "24px",
                                            minHeight: "24px",
                                        }}
                                    />
                                </div>
                            )
                        )}
                        <hr />
                        <b>Reinforcement</b>
                        <div>
                            <span>
                                <InputRadio
                                    id="max-upgrade"
                                    name="upgrade-level"
                                    onClick={() => {
                                        setReinforced(true);
                                    }}
                                    checked={reinforced}
                                    label="Reinforced (+10 or +25)"
                                />
                            </span>
                        </div>
                        <div>
                            <span>
                                <InputRadio
                                    id="min-upgrade"
                                    name="upgrade-level"
                                    onClick={() => {
                                        setReinforced(false);
                                    }}
                                    checked={!reinforced}
                                    label="Not Reinforced (+0)"
                                />
                            </span>
                        </div>
                        <hr />
                        <div>
                            <span>
                                <input
                                    id="requirements"
                                    type="checkbox"
                                    onChange={(event) => {
                                        setRequireStats(event.target.checked);
                                    }}
                                    checked={requireStats}
                                />
                                <label
                                    htmlFor="requirements"
                                    style={{
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                >
                                    Requirements Met
                                </label>
                            </span>
                        </div>
                        <div>
                            <span>
                                <input
                                    type="checkbox"
                                    id="buffable"
                                    onChange={(event) => {
                                        setBuffableOnly(event.target.checked);
                                    }}
                                    checked={buffableOnly}
                                />
                                <label
                                    htmlFor="buffable"
                                    style={{
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                >
                                    Buffable Only
                                </label>
                            </span>
                        </div>
                        <div>
                            <span>
                                <input
                                    type="checkbox"
                                    id="split-damage"
                                    onChange={(event) => {
                                        setSplitDamage(event.target.checked);
                                    }}
                                    checked={splitDamage}
                                />
                                <label
                                    htmlFor="split-damage"
                                    style={{
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                >
                                    Allow Split Damage
                                </label>
                            </span>
                        </div>
                        <div>
                            <span>
                                <input
                                    type="checkbox"
                                    id="status-effects"
                                    onChange={(event) => {
                                        setConsiderStatusEffects(
                                            event.target.checked
                                        );
                                    }}
                                    checked={considerStatusEffects}
                                />
                                <label
                                    htmlFor="status-effects"
                                    style={{
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                >
                                    Consider Status Effects
                                </label>
                            </span>
                        </div>
                        <hr />
                        <b>Handedness</b>
                        <div>
                            <span>
                                <InputRadio
                                    id="2h-never"
                                    name="handedness"
                                    onClick={(event) => {
                                        setTwoHanded(!event.target.checked);
                                    }}
                                    checked={!twoHanded}
                                    label="One-handing"
                                />
                            </span>
                        </div>
                        <div>
                            <span>
                                <InputRadio
                                    id="2h-always"
                                    name="handedness"
                                    onClick={(event) => {
                                        setTwoHanded(event.target.checked);
                                    }}
                                    checked={twoHanded}
                                    label="Two-handing"
                                />
                            </span>
                        </div>
                        <hr />
                        <div>
                            <b>Infusions</b>
                            <span>
                                <button
                                    id="infusion-any"
                                    onClick={() => setAllInfusions(true)}
                                    style={{
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                >
                                    Any
                                </button>
                                <button
                                    id="infusion-none"
                                    onClick={() => setAllInfusions(false)}
                                    style={{
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                >
                                    None
                                </button>
                            </span>
                        </div>
                        {(Object.keys(infusions) as InfusionMapKey[])
                            .filter((i) => i != "unique")
                            .map((key: InfusionMapKey, i) => (
                                <div key={key}>
                                    <span>
                                        <input
                                            id={"infusion-" + key}
                                            value={key}
                                            type="checkbox"
                                            name="infusion"
                                            onChange={(event) => {
                                                updateInfusions(
                                                    key,
                                                    event.target.checked
                                                );
                                            }}
                                            checked={infusions[key]}
                                        />
                                        <label
                                            htmlFor={key + "-infusion"}
                                            style={{
                                                minWidth: "24px",
                                                minHeight: "24px",
                                            }}
                                        >
                                            {INFUSION_NAMES[i]}
                                        </label>
                                    </span>
                                </div>
                            ))}
                        <hr />
                        <div>
                            <b>Attack Power Types</b>
                            <span>
                                <button
                                    id="attack-power-any"
                                    onClick={() => {
                                        setAllAttackPowerTypes(true);
                                    }}
                                    style={{
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                >
                                    Any
                                </button>
                                <button
                                    id="attack-power-none"
                                    onClick={() =>
                                        setAllAttackPowerTypes(false)
                                    }
                                    style={{
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                >
                                    None
                                </button>
                            </span>
                        </div>
                        <div>
                            <span style={{ width: "100%" }}>
                                <button
                                    id="attack-power-include"
                                    style={{
                                        width: "100%",
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                    onClick={() =>
                                        setAttackPowerTypesInclude(
                                            !attackPowerTypesInclude
                                        )
                                    }
                                >
                                    {attackPowerTypesInclude
                                        ? "ONLY INCLUDE results that contain..."
                                        : "EXCLUDE results that contain..."}
                                </button>
                            </span>
                        </div>
                        <div>
                            <span>
                                <InputRadio
                                    id="attack-power-type-any"
                                    name="attack-power-type-mode"
                                    onClick={() => {
                                        setAttackPowerTypeMode(
                                            ATTACK_POWER_TYPE_MODE_ANY
                                        );
                                    }}
                                    checked={
                                        attackPowerTypeMode ===
                                        ATTACK_POWER_TYPE_MODE_ANY
                                    }
                                    label="ANY of the following"
                                />
                            </span>
                        </div>
                        <div>
                            <span>
                                <InputRadio
                                    id="attack-power-type-all"
                                    name="attack-power-type-mode"
                                    onClick={() => {
                                        setAttackPowerTypeMode(
                                            ATTACK_POWER_TYPE_MODE_ALL
                                        );
                                    }}
                                    checked={
                                        attackPowerTypeMode ===
                                        ATTACK_POWER_TYPE_MODE_ALL
                                    }
                                    label="ALL of the following"
                                />
                            </span>
                        </div>
                        <div>
                            <span>
                                <InputRadio
                                    id="attack-power-type-exactly"
                                    name="attack-power-type-mode"
                                    onClick={() => {
                                        setAttackPowerTypeMode(
                                            ATTACK_POWER_TYPE_MODE_EXACTLY
                                        );
                                    }}
                                    checked={
                                        attackPowerTypeMode ===
                                        ATTACK_POWER_TYPE_MODE_EXACTLY
                                    }
                                    label="EXACTLY the following"
                                />
                            </span>
                        </div>
                        {(
                            Object.keys(
                                attackPowerTypes
                            ) as AttackPowerTypeMapKey[]
                        ).map((key: AttackPowerTypeMapKey, i) => (
                            <div key={key}>
                                <span>
                                    <input
                                        id={"attack-power-type-" + key}
                                        value={key}
                                        type="checkbox"
                                        name="attack-power-type"
                                        onChange={(event) => {
                                            updateAttackPowerTypes(
                                                key,
                                                event.target.checked
                                            );
                                        }}
                                        checked={attackPowerTypes[key]}
                                    />
                                    <label
                                        htmlFor={key + "-attack-power-type"}
                                        style={{
                                            minWidth: "24px",
                                            minHeight: "24px",
                                        }}
                                    >
                                        {ATTACK_POWER_TYPE_NAMES[i]}
                                    </label>
                                </span>
                            </div>
                        ))}
                        {ignoredWeapons.length ? (
                            <>
                                <hr />
                                <div>
                                    <b>Ignored Weapons</b>
                                    <button
                                        id="ignored-clear-all"
                                        onClick={clearIgnoredWeapons}
                                        style={{
                                            minHeight: "24px",
                                            minWidth: "24px",
                                        }}
                                    >
                                        Restore All
                                    </button>
                                </div>
                                                                <div>
    <ul
    id="ignored-items"
    style={{ listStyle: "none" }}
>
                                        {ignoredWeapons.map((weaponName) => (
                                            <li
                                                key={weaponName}
                                                style={{ display: "flex" }}
                                            >
                                                {weaponName}
                                                <button
                                                    aria-label={
                                                        "Restore " + weaponName
                                                    }
                                                    onClick={() =>
                                                        unignoreWeapon(weaponName)
                                                    }
                                                    style={{
                                                        color: "var(--contrast)",
                                                        backgroundColor:
                                                            "var(--accent)",
                                                        minWidth: "24px",
                                                        minHeight: "24px",
                                                        border: "none",
                                                        borderRadius: "3px",
                                                    }}
                                                >
                                                    {" "}
                                                    →
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </>
                        ) : null}
                    </article>
                    {/* <!-- results --> */}
                    <article style={{ flexBasis: "60%" }}>
                        <b>Attack Power</b>
                        <div style={{ overflow: "auto" }}>
                            <table
                                style={{ minWidth: "100%", minHeight: "100%" }}
                            >
                                <thead>
                                    <tr>
                                        <th>
                                            <b style={{ userSelect: "none" }}>
                                                Rank
                                            </b>
                                        </th>
                                        <th style={{ minWidth: "2rem" }}>
                                            <b style={{ userSelect: "none" }}>
                                                Weapon
                                            </b>
                                        </th>
                                        <th
                                            id="max"
                                            onClick={() => {
                                                sortBy.column == "max"
                                                    ? setSortBy({
                                                          ...sortBy,
                                                          desc: !sortBy.desc,
                                                      })
                                                    : setSortBy({
                                                          column: "max",
                                                          desc: true,
                                                      });
                                            }}
                                            onMouseOver={(event) =>
                                                (event.currentTarget.style.cursor =
                                                    "pointer")
                                            }
                                            style={{ userSelect: "none" }}
                                        >
                                            <b> Max </b>
                                        </th>
                                        {Object.entries(INFUSIONS)
                                            .filter(([key]) => key != "unique")
                                            .map(
                                                ([key, value]: [
                                                    string,
                                                    InfusionData
                                                ]) => (
                                                    <th
                                                        key={key}
                                                        id={key}
                                                        onClick={() => {
                                                            sortBy.column == key
                                                                ? setSortBy({
                                                                      ...sortBy,
                                                                      desc: !sortBy.desc,
                                                                  })
                                                                : setSortBy({
                                                                      column: key as InfusionMapKey,
                                                                      desc: true,
                                                                  });
                                                        }}
                                                    >
                                                        <Image
                                                            src={
                                                                "/icons/infusions/" +
                                                                key +
                                                                ".jpg"
                                                            }
                                                            style={{
                                                                maxWidth:
                                                                    "20px",
                                                            }}
                                                            width={20}
                                                            height={20}
                                                            title={value.name}
                                                            alt={value.name}
                                                        />
                                                    </th>
                                                )
                                            )}
                                    </tr>
                                </thead>
                                <tbody
                                    id="weapons"
                                    style={{ minHeight: "100%" }}
                                >
                                    {results.length
                                        ? mapResults(results, sortBy, ignoreWeapon)
                                        : // preload 20 skeleton rows
                                          Array(20)
                                              .fill(0)
                                              .map((_, i) => (
                                                  <WeaponResultRow
                                                      key={i}
                                                      weaponName={
                                                          "No Results..."
                                                      }
                                                      attackRatings={{}}
                                                      max={0}
                                                      arBreakdown={{}}
                                                      rank={i + 1}
                                                  />
                                              ))}
                                </tbody>
                            </table>
                        </div>
                    </article>
                    {/* <!-- categories --> */}
                    <article style={{ flexBasis: "15%" }}>
                        <div>
                            <b>Categories</b>
                            <span>
                                <button
                                    id="category-any"
                                    onClick={() => setAllCategories(true)}
                                    style={{
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                >
                                    Any
                                </button>
                                <button
                                    id="category-none"
                                    onClick={() => setAllCategories(false)}
                                    style={{
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                >
                                    None
                                </button>
                            </span>
                        </div>
                        <hr />
                        <div>
                            <b>Weapons</b>
                            <span>
                                <button
                                    id="category-weapon-any"
                                    onClick={() => setAllWeaponCategories(true)}
                                    style={{
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                >
                                    Any
                                </button>
                                <button
                                    id="category-weapon-none"
                                    onClick={() =>
                                        setAllWeaponCategories(false)
                                    }
                                    style={{
                                        minWidth: "24px",
                                        minHeight: "24px",
                                    }}
                                >
                                    None
                                </button>
                            </span>
                        </div>
                        {(Object.keys(categories) as CategoryMapKey[]).map(
                            (categoryId: CategoryMapKey, i: number) =>
                                i == CATEGORY_NAMES[0].length
                                    ? [
                                          <hr key={"hr_" + categoryId} />,
                                          <div key={"div_" + categoryId}>
                                              <b>Ranged</b>
                                          </div>,
                                          createCategoryCheckbox(categoryId, i),
                                      ].map((c: JSX.Element) => c)
                                    : i ==
                                      CATEGORY_NAMES[0].length +
                                          CATEGORY_NAMES[1].length
                                    ? [
                                          <hr key={"hr_" + categoryId} />,
                                          <div key={"div_" + categoryId}>
                                              <b>Shields</b>
                                          </div>,
                                          createCategoryCheckbox(categoryId, i),
                                      ].map((c: JSX.Element) => c)
                                    : i ==
                                      CATEGORY_NAMES[0].length +
                                          CATEGORY_NAMES[1].length +
                                          CATEGORY_NAMES[2].length
                                    ? [
                                          <hr key={"hr_" + categoryId} />,
                                          <div key={"div_" + categoryId}>
                                              <b>Catalysts</b>
                                          </div>,
                                          createCategoryCheckbox(categoryId, i),
                                      ].map((c: JSX.Element) => c)
                                    : createCategoryCheckbox(categoryId, i)
                        )}
                    </article>
                </div>
                <div>
                    <h2 style={{ textAlign: "center" }}>Notes</h2>
                    <p>
                        Click the headers in the table to sort the table based
                        on that column.
                    </p>
                    <p>
                        You can choose between six modes of attack power type
                        filtering:
                    </p>
                    <ul>
                        <li>
                            INCLUDE:
                            <ul>
                                <li>
                                    ANY: Will display an attack rating as long
                                    as it includes any one of the selected
                                    attack power types.
                                </li>
                                <li>
                                    ALL: Will display an attack rating as long
                                    as it includes all of the selected attack
                                    power types.
                                </li>
                                <li>
                                    EXACTLY: Will display an attack rating only
                                    if it consists of exactly the combination of
                                    attack power types selected.
                                </li>
                            </ul>
                        </li>
                        <li>
                            EXCLUDE:
                            <ul>
                                <li>
                                    ANY: Will not display an attack rating as
                                    long as it includes any one of the selected
                                    attack power types.
                                </li>
                                <li>
                                    ALL: Will not display an attack rating as
                                    long as it includes all of the selected
                                    attack power types.
                                </li>
                                <li>
                                    EXACTLY: Will not display an attack rating
                                    only if it consists of exactly the
                                    combination of attack power types selected.
                                </li>
                            </ul>
                        </li>
                    </ul>
                    <p>
                        Glintstone Staves and Sacred Seals will show their{" "}
                        <em>attack rating</em>, not their <em>spell scaling</em>
                        .
                    </p>
                    <p>
                        The same holds true for shields, which are also sorted
                        based on <em>attack rating</em>.
                    </p>
                </div>
            </main>
        </div>
    );
}
