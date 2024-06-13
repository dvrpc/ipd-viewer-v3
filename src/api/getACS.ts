const apiKey = import.meta.env.VITE_MAPBOX_TOKEN;

const a = {
    blk_est: "B02001_003", // Black or African American alone
    aia_est: "B02001_004", // American Indian and Alaska Native alone
    asn_est: "B02001_005", // Asian alone
    hpi_est: "B02001_006", // Native Hawaiian and Other Pacific Islander alone
    oth_est: "B02001_007", // Some other race alone
    two_est: "B02001_008", // Two or more races
}

'https://api.census.gov/data/2022/acs/acs5/profile?get=group(DP05)&ucgid=1400000US34005704009&key=c79da1491746793c632c4302fedc42a637fad023'